import { NextRequest, NextResponse } from "next/server";
import {
  getInvitationById,
  markInvitationAsPaid,
  upsertPaymentTransaction,
} from "@/lib/db";

/**
 * Test / Demo to'lov webhooki (faqat demo yoqilganida yoki dev muhitda ishlaydi)
 */
export async function POST(req: NextRequest) {
  const demoAllowed =
    process.env.NEXT_PUBLIC_ENABLE_DEMO_PAYMENT === "true" ||
    process.env.NODE_ENV !== "production";

  if (!demoAllowed) {
    return NextResponse.json(
      { error: "Demo to‘lov rejimi o‘chirilgan." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const invitationId = String(body?.invitation_id ?? "");
    if (!invitationId) {
      return NextResponse.json(
        { error: "invitation_id talab qilinadi." },
        { status: 400 }
      );
    }

    const invitation = await getInvitationById(invitationId);
    if (!invitation || !invitation.id) {
      return NextResponse.json(
        { error: "Taklifnoma topilmadi." },
        { status: 404 }
      );
    }

    await markInvitationAsPaid(invitation.id, "demo");
    await upsertPaymentTransaction({
      invitation_id: invitation.id,
      provider: "demo",
      external_id: `demo-${invitation.id}-${Date.now()}`,
      amount: invitation.price,
      state: 2,
      create_time: Date.now(),
      perform_time: Date.now(),
    });

    return NextResponse.json({ ok: true, is_paid: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Demo to‘lovda xatolik.",
      },
      { status: 500 }
    );
  }
}
