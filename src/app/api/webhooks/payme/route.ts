import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  getInvitationById,
  getPaymentTransaction,
  markInvitationAsPaid,
  upsertPaymentTransaction,
} from "@/lib/db";

interface PaymeRpcRequest {
  id?: number | string;
  method?: string;
  params?: {
    id?: string;
    time?: number;
    amount?: number;
    reason?: number;
    account?: {
      invitation_id?: string;
    };
  };
}

function rpcError(
  id: number | string | null | undefined,
  code: number,
  uzMessage: string
) {
  return NextResponse.json({
    jsonrpc: "2.0",
    id: id ?? null,
    error: {
      code,
      message: {
        uz: uzMessage,
        ru: uzMessage,
        en: uzMessage,
      },
    },
  });
}

function verifyPaymeAuth(req: NextRequest): boolean {
  const secretKey = process.env.PAYME_SECRET_KEY;
  if (!secretKey || secretKey.includes("your-payme")) {
    return false;
  }

  const authHeader = req.headers.get("authorization") || "";
  if (!authHeader.startsWith("Basic ")) {
    return false;
  }

  try {
    const decoded = Buffer.from(authHeader.slice(6), "base64").toString("utf8");
    const [, providedKey = ""] = decoded.split(":");
    const a = Buffer.from(providedKey, "utf8");
    const b = Buffer.from(secretKey, "utf8");
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

/**
 * Payme Merchant JSON-RPC 2.0 Webhook
 */
export async function POST(req: NextRequest) {
  let body: PaymeRpcRequest = {};
  try {
    body = (await req.json()) as PaymeRpcRequest;
  } catch {
    return rpcError(null, -32700, "Noto‘g‘ri JSON formati");
  }

  const { id, method, params = {} } = body;

  if (!verifyPaymeAuth(req)) {
    return rpcError(id, -32504, "Avtorizatsiya xatosi");
  }

  try {
    switch (method) {
      case "CheckPerformTransaction": {
        const invitationId = params.account?.invitation_id || "";
        const invitation = await getInvitationById(invitationId);
        if (!invitation || !invitation.id) {
          return rpcError(id, -31050, "Taklifnoma topilmadi");
        }
        if (invitation.is_paid) {
          return rpcError(id, -31051, "Ushbu taklifnoma allaqachon to‘langan");
        }
        const expectedTiyin = invitation.price * 100;
        if (Number(params.amount) !== expectedTiyin) {
          return rpcError(id, -31001, "To‘lov summasi noto‘g‘ri");
        }
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: { allow: true },
        });
      }

      case "CreateTransaction": {
        const externalId = params.id || "";
        const invitationId = params.account?.invitation_id || "";
        const invitation = await getInvitationById(invitationId);

        if (!invitation || !invitation.id) {
          return rpcError(id, -31050, "Taklifnoma topilmadi");
        }
        const expectedTiyin = invitation.price * 100;
        if (Number(params.amount) !== expectedTiyin) {
          return rpcError(id, -31001, "To‘lov summasi noto‘g‘ri");
        }

        const existing = await getPaymentTransaction("payme", externalId);
        if (existing) {
          if (existing.state !== 1) {
            return rpcError(id, -31008, "Tranzaksiya holati mos emas");
          }
          return NextResponse.json({
            jsonrpc: "2.0",
            id,
            result: {
              create_time: existing.create_time,
              transaction: existing.id,
              state: existing.state,
            },
          });
        }

        if (invitation.is_paid) {
          return rpcError(id, -31051, "Ushbu taklifnoma allaqachon to‘langan");
        }

        const createTime = params.time || Date.now();
        const tx = await upsertPaymentTransaction({
          invitation_id: invitation.id,
          provider: "payme",
          external_id: externalId,
          amount: invitation.price,
          state: 1,
          create_time: createTime,
          raw_payload: body,
        });

        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            create_time: createTime,
            transaction: tx.id,
            state: 1,
          },
        });
      }

      case "PerformTransaction": {
        const externalId = params.id || "";
        const tx = await getPaymentTransaction("payme", externalId);
        if (!tx) {
          return rpcError(id, -31003, "Tranzaksiya topilmadi");
        }

        if (tx.state === 2) {
          return NextResponse.json({
            jsonrpc: "2.0",
            id,
            result: {
              transaction: tx.id,
              perform_time: tx.perform_time,
              state: 2,
            },
          });
        }

        if (tx.state !== 1) {
          return rpcError(id, -31008, "Tranzaksiyani yakunlab bo‘lmaydi");
        }

        const performTime = Date.now();
        await markInvitationAsPaid(tx.invitation_id, "payme");
        await upsertPaymentTransaction({
          invitation_id: tx.invitation_id,
          provider: "payme",
          external_id: externalId,
          amount: tx.amount,
          state: 2,
          create_time: tx.create_time,
          perform_time: performTime,
        });

        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            transaction: tx.id,
            perform_time: performTime,
            state: 2,
          },
        });
      }

      case "CancelTransaction": {
        const externalId = params.id || "";
        const tx = await getPaymentTransaction("payme", externalId);
        if (!tx) {
          return rpcError(id, -31003, "Tranzaksiya topilmadi");
        }

        const cancelTime = tx.cancel_time || Date.now();
        const newState = tx.state === 2 ? -2 : -1;

        await upsertPaymentTransaction({
          invitation_id: tx.invitation_id,
          provider: "payme",
          external_id: externalId,
          amount: tx.amount,
          state: newState,
          create_time: tx.create_time,
          perform_time: tx.perform_time,
          cancel_time: cancelTime,
          reason: params.reason ?? 1,
        });

        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            transaction: tx.id,
            cancel_time: cancelTime,
            state: newState,
          },
        });
      }

      case "CheckTransaction": {
        const externalId = params.id || "";
        const tx = await getPaymentTransaction("payme", externalId);
        if (!tx) {
          return rpcError(id, -31003, "Tranzaksiya topilmadi");
        }
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            create_time: tx.create_time ?? 0,
            perform_time: tx.perform_time ?? 0,
            cancel_time: tx.cancel_time ?? 0,
            transaction: tx.id,
            state: tx.state,
            reason: tx.reason ?? null,
          },
        });
      }

      default:
        return rpcError(id, -32601, "Metod topilmadi");
    }
  } catch {
    return rpcError(id, -32400, "Ichki server xatosi");
  }
}
