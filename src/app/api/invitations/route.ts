import { NextRequest, NextResponse } from "next/server";
import {
  createInvitationRecord,
  getInvitationBySlug,
  isSlugAvailable,
} from "@/lib/db";
import {
  normalizeSlug,
  validateCreateInvitationPayload,
  validateSlug,
} from "@/lib/validation";

function buildPaymentUrls(invitationId: string, slug: string, price: number) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const returnUrl = `${siteUrl}/checkout?slug=${encodeURIComponent(slug)}`;

  // Click checkout URL
  const clickServiceId = process.env.CLICK_SERVICE_ID;
  const clickMerchantId = process.env.CLICK_MERCHANT_ID;
  let clickUrl: string | null = null;
  if (
    clickServiceId &&
    clickMerchantId &&
    !clickServiceId.includes("your-click")
  ) {
    const params = new URLSearchParams({
      service_id: clickServiceId,
      merchant_id: clickMerchantId,
      amount: String(price),
      transaction_param: invitationId,
      return_url: returnUrl,
    });
    clickUrl = `https://my.click.uz/services/pay?${params.toString()}`;
  }

  // Payme checkout URL (base64 encoded params in tiyin)
  const paymeMerchantId = process.env.PAYME_MERCHANT_ID;
  let paymeUrl: string | null = null;
  if (paymeMerchantId && !paymeMerchantId.includes("your-payme")) {
    const amountTiyin = price * 100;
    const rawParams = `m=${paymeMerchantId};ac.invitation_id=${invitationId};a=${amountTiyin};c=${returnUrl}`;
    const encoded = Buffer.from(rawParams, "utf-8").toString("base64");
    const base =
      process.env.PAYME_TEST_MODE === "true"
        ? "https://test.paycom.uz"
        : "https://checkout.paycom.uz";
    paymeUrl = `${base}/${encoded}`;
  }

  const demoEnabled =
    process.env.NEXT_PUBLIC_ENABLE_DEMO_PAYMENT === "true" ||
    process.env.NODE_ENV !== "production";

  return { clickUrl, paymeUrl, demoEnabled };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const checkSlug = searchParams.get("checkSlug");
    const slug = searchParams.get("slug");
    const isCheckout = searchParams.get("checkout") === "1";

    if (checkSlug !== null) {
      const normalized = normalizeSlug(checkSlug);
      const check = validateSlug(normalized);
      if (!check.valid) {
        return NextResponse.json({
          available: false,
          slug: normalized,
          error: check.error,
        });
      }
      const available = await isSlugAvailable(normalized);
      return NextResponse.json({
        available,
        slug: normalized,
        error: available ? null : "Bu ssilka allaqachon band qilingan.",
      });
    }

    if (slug) {
      const normalized = normalizeSlug(slug);
      const invitation = await getInvitationBySlug(normalized, false);
      if (!invitation) {
        return NextResponse.json(
          { error: "Taklifnoma topilmadi." },
          { status: 404 }
        );
      }

      if (isCheckout && invitation.id) {
        return NextResponse.json({
          invitation,
          paymentUrls: buildPaymentUrls(
            invitation.id,
            invitation.slug,
            invitation.price
          ),
        });
      }

      return NextResponse.json({ invitation });
    }

    return NextResponse.json(
      { error: "checkSlug yoki slug parametri yuborilishi shart." },
      { status: 400 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Serverda xatolik yuz berdi.",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = validateCreateInvitationPayload(body);

    if (!validated.valid) {
      return NextResponse.json({ error: validated.error }, { status: 400 });
    }

    const available = await isSlugAvailable(validated.data.slug);
    if (!available) {
      return NextResponse.json(
        { error: "Tanlangan ssilka allaqachon band. Boshqa ssilka tanlang." },
        { status: 409 }
      );
    }

    const created = await createInvitationRecord({
      ...validated.data,
      price: validated.price,
    });

    const { manage_token, ...safeInvitation } = created;
    return NextResponse.json(
      {
        invitation: safeInvitation,
        manage_token,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Taklifnomani saqlashda xatolik.",
      },
      { status: 500 }
    );
  }
}
