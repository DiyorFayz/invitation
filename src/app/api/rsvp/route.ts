import { NextRequest, NextResponse } from "next/server";
import { createRsvpRecord, getInvitationBySlug } from "@/lib/db";
import { normalizeSlug } from "@/lib/validation";
import { TIERS } from "@/types/invitation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const slug = normalizeSlug(String(body?.slug ?? ""));
    const guest_name = String(body?.guest_name ?? "").trim();
    const will_attend = Boolean(body?.will_attend);
    const rawCount = Number(body?.guests_count ?? 1);
    const guests_count = will_attend
      ? Math.min(20, Math.max(1, Math.floor(Number.isFinite(rawCount) ? rawCount : 1)))
      : 1;
    const message =
      typeof body?.message === "string" && body.message.trim().length > 0
        ? body.message.trim().slice(0, 500)
        : null;

    if (!slug || guest_name.length < 2) {
      return NextResponse.json(
        { error: "Ism va taklifnoma manzili to‘g‘ri kiritilishi shart." },
        { status: 400 }
      );
    }

    const invitation = await getInvitationBySlug(slug, false);
    if (!invitation || !invitation.id) {
      return NextResponse.json(
        { error: "Taklifnoma topilmadi." },
        { status: 404 }
      );
    }

    if (!invitation.is_paid) {
      return NextResponse.json(
        { error: "Taklifnoma hali faollashtirilmagan." },
        { status: 403 }
      );
    }

    if (!TIERS[invitation.tier].hasRsvp) {
      return NextResponse.json(
        { error: "Ushbu tarifda RSVP funksiyasi mavjud emas." },
        { status: 403 }
      );
    }

    const rsvp = await createRsvpRecord({
      invitation_id: invitation.id,
      guest_name: guest_name.slice(0, 100),
      will_attend,
      guests_count,
      message,
    });

    return NextResponse.json({ rsvp }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "RSVP saqlashda xatolik.",
      },
      { status: 500 }
    );
  }
}
