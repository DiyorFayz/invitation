import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  getInvitationById,
  getPaymentTransaction,
  markInvitationAsPaid,
  upsertPaymentTransaction,
} from "@/lib/db";

function md5Hex(input: string): string {
  return crypto.createHash("md5").update(input, "utf8").digest("hex");
}

function safeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a.toLowerCase(), "utf8");
  const bufB = Buffer.from(b.toLowerCase(), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

async function parseClickBody(req: NextRequest): Promise<Record<string, string>> {
  const contentType = req.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const json = (await req.json()) as Record<string, unknown>;
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(json)) {
      out[k] = v === undefined || v === null ? "" : String(v);
    }
    return out;
  }

  const formText = await req.text();
  const params = new URLSearchParams(formText);
  const out: Record<string, string> = {};
  params.forEach((value, key) => {
    out[key] = value;
  });
  return out;
}

/**
 * Click Merchant API Webhook (Prepare action=0, Complete action=1)
 */
export async function POST(req: NextRequest) {
  try {
    const secretKey = process.env.CLICK_SECRET_KEY;
    if (!secretKey || secretKey.includes("your-click")) {
      return NextResponse.json(
        { error: -9, error_note: "Click credentials are not configured" },
        { status: 500 }
      );
    }

    const body = await parseClickBody(req);
    const {
      click_trans_id = "",
      service_id = "",
      merchant_trans_id = "",
      merchant_prepare_id = "",
      amount = "",
      action = "",
      error = "0",
      error_note = "",
      sign_time = "",
      sign_string = "",
    } = body;

    // 1. Verify MD5 signature
    const signBase =
      action === "1"
        ? `${click_trans_id}${service_id}${secretKey}${merchant_trans_id}${merchant_prepare_id}${amount}${action}${sign_time}`
        : `${click_trans_id}${service_id}${secretKey}${merchant_trans_id}${amount}${action}${sign_time}`;

    const expectedSign = md5Hex(signBase);
    if (!sign_string || !safeEqualHex(expectedSign, sign_string)) {
      return NextResponse.json({
        error: -1,
        error_note: "SIGN CHECK FAILED!",
      });
    }

    // 2. Find invitation
    const invitation = await getInvitationById(merchant_trans_id);
    if (!invitation || !invitation.id) {
      return NextResponse.json({
        error: -5,
        error_note: "User/Invitation does not exist",
      });
    }

    // 3. Strict amount validation (amount === invitation.price)
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount !== invitation.price) {
      return NextResponse.json({
        error: -2,
        error_note: "Incorrect parameter amount",
      });
    }

    // 4. Already paid check
    if (invitation.is_paid && action === "0") {
      return NextResponse.json({
        error: -4,
        error_note: "Already paid",
      });
    }

    // 5. Handle Prepare (action === "0")
    if (action === "0") {
      await upsertPaymentTransaction({
        invitation_id: invitation.id,
        provider: "click",
        external_id: click_trans_id,
        amount: numericAmount,
        state: 1,
        create_time: Date.now(),
        raw_payload: body,
      });

      return NextResponse.json({
        click_trans_id,
        merchant_trans_id,
        merchant_prepare_id: invitation.id,
        error: 0,
        error_note: "Success",
      });
    }

    // 6. Handle Complete (action === "1")
    if (action === "1") {
      const existingTx = await getPaymentTransaction("click", click_trans_id);
      if (!existingTx) {
        return NextResponse.json({
          error: -6,
          error_note: "Transaction does not exist",
        });
      }

      if (Number(error) < 0) {
        await upsertPaymentTransaction({
          invitation_id: invitation.id,
          provider: "click",
          external_id: click_trans_id,
          amount: numericAmount,
          state: -1,
          cancel_time: Date.now(),
          raw_payload: { error, error_note },
        });
        return NextResponse.json({
          click_trans_id,
          merchant_trans_id,
          merchant_confirm_id: invitation.id,
          error: -9,
          error_note: "Transaction cancelled",
        });
      }

      if (!invitation.is_paid) {
        await markInvitationAsPaid(invitation.id, "click");
      }

      await upsertPaymentTransaction({
        invitation_id: invitation.id,
        provider: "click",
        external_id: click_trans_id,
        amount: numericAmount,
        state: 2,
        perform_time: Date.now(),
        raw_payload: body,
      });

      return NextResponse.json({
        click_trans_id,
        merchant_trans_id,
        merchant_confirm_id: invitation.id,
        error: 0,
        error_note: "Success",
      });
    }

    return NextResponse.json({
      error: -3,
      error_note: "Action not found",
    });
  } catch {
    return NextResponse.json({
      error: -8,
      error_note: "Error in request from click",
    });
  }
}
