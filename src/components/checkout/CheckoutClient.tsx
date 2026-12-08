"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  KeyRound,
  Loader2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { InvitationData, TIERS, getTemplateById } from "@/types/invitation";

interface PaymentUrls {
  clickUrl: string | null;
  paymeUrl: string | null;
  demoEnabled: boolean;
}

export function CheckoutClient() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") || "";
  const urlToken = searchParams.get("token") || "";

  const [invitation, setInvitation] = useState<InvitationData | null>(null);
  const [paymentUrls, setPaymentUrls] = useState<PaymentUrls | null>(null);
  const [manageToken, setManageToken] = useState<string>(urlToken);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [demoPaying, setDemoPaying] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState(false);
  const [copiedManage, setCopiedManage] = useState(false);

  const fetchCheckoutInfo = async () => {
    if (!slug) {
      setError("Taklifnoma manzili (slug) ko‘rsatilmagan.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(
        `/api/invitations?slug=${encodeURIComponent(slug)}&checkout=1`
      );
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Taklifnoma topilmadi.");
      } else {
        setInvitation(json.invitation);
        setPaymentUrls(json.paymentUrls);
      }
    } catch {
      setError("Ma’lumotlarni yuklashda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    async function init() {
      if (!urlToken && slug) {
        try {
          const stored = sessionStorage.getItem(`manage_token_${slug}`);
          if (stored && active) setManageToken(stored);
        } catch {
          // ignore
        }
      }
      if (!slug) {
        if (active) {
          setError("Taklifnoma manzili (slug) ko‘rsatilmagan.");
          setLoading(false);
        }
        return;
      }
      try {
        const res = await fetch(
          `/api/invitations?slug=${encodeURIComponent(slug)}&checkout=1`
        );
        const json = await res.json();
        if (!active) return;
        if (!res.ok) {
          setError(json.error || "Taklifnoma topilmadi.");
        } else {
          setInvitation(json.invitation);
          setPaymentUrls(json.paymentUrls);
        }
      } catch {
        if (active) setError("Ma’lumotlarni yuklashda xatolik yuz berdi.");
      } finally {
        if (active) setLoading(false);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, [slug, urlToken]);

  const handleDemoPayment = async () => {
    if (!invitation?.id) return;
    setDemoPaying(true);
    setError(null);
    try {
      const res = await fetch("/api/webhooks/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invitation_id: invitation.id }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Demo to‘lovda xatolik.");
      } else {
        await fetchCheckoutInfo();
      }
    } catch {
      setError("Server bilan aloqa uzildi.");
    } finally {
      setDemoPaying(false);
    }
  };

  const copyText = async (text: string, which: "slug" | "manage") => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === "slug") {
        setCopiedSlug(true);
        setTimeout(() => setCopiedSlug(false), 2000);
      } else {
        setCopiedManage(true);
        setTimeout(() => setCopiedManage(false), 2000);
      }
    } catch {
      // ignore
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf8f5]">
        <Loader2 className="h-6 w-6 animate-spin text-stone-700" />
      </div>
    );
  }

  if (error || !invitation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf8f5] p-4">
        <div className="max-w-md w-full rounded-3xl border border-stone-200 bg-white p-7 text-center space-y-4">
          <h1 className="font-serif text-xl font-bold text-stone-900">
            Xatolik
          </h1>
          <p className="text-sm text-stone-600">
            {error || "Taklifnoma topilmadi."}
          </p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-xs font-bold text-white"
          >
            Konstruktorga qaytish
          </Link>
        </div>
      </div>
    );
  }

  const tier = TIERS[invitation.tier];
  const tpl = getTemplateById(invitation.template_id);
  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_SITE_URL || "";
  const publicUrl = `${origin}/${invitation.slug}`;
  const manageUrl = manageToken
    ? `${origin}/${invitation.slug}/manage?token=${encodeURIComponent(manageToken)}`
    : null;

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 py-10 px-4">
      <div className="mx-auto max-w-xl space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Bosh sahifaga qaytish
        </Link>

        {/* Paid Success State */}
        {invitation.is_paid ? (
          <div className="rounded-3xl border border-emerald-200 bg-white p-7 shadow-lg space-y-6">
            <div className="text-center space-y-2">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
              <h1 className="font-serif text-2xl font-bold text-stone-950">
                Taklifnomangiz faollashtirildi!
              </h1>
              <p className="text-sm text-stone-600">
                To‘lov muvaffaqiyatli tasdiqlandi. Endi quyidagi ssilkani
                mehmonlarga Telegram yoki WhatsApp orqali yuborishingiz mumkin.
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4 space-y-2">
              <p className="text-xs font-bold text-stone-500 uppercase">
                Mehmonlar uchun asosiy ssilka
              </p>
              <div className="flex items-center gap-2">
                <input
                  readOnly
                  value={publicUrl}
                  className="flex-1 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-mono text-stone-800"
                />
                <button
                  type="button"
                  onClick={() => copyText(publicUrl, "slug")}
                  className="rounded-xl bg-stone-900 px-3 py-2 text-xs font-bold text-white inline-flex items-center gap-1"
                >
                  {copiedSlug ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  Nusxa
                </button>
              </div>
              <Link
                href={`/${invitation.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:underline pt-1"
              >
                Taklifnomani ochib ko‘rish
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>

            {manageUrl && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 space-y-2">
                <p className="flex items-center gap-1.5 text-xs font-bold text-amber-900 uppercase">
                  <KeyRound className="h-3.5 w-3.5" />
                  Kelin-kuyov maxfiy boshqaruv paneli (RSVP)
                </p>
                <p className="text-[11px] text-amber-800">
                  Bu ssilkani saqlab qo‘ying va begonalarga bermang! U orqali
                  mehmonlar javobini ko‘rasiz.
                </p>
                <div className="flex items-center gap-2">
                  <input
                    readOnly
                    value={manageUrl}
                    className="flex-1 rounded-xl border border-amber-200 bg-white px-3 py-2 text-xs font-mono text-stone-800"
                  />
                  <button
                    type="button"
                    onClick={() => copyText(manageUrl, "manage")}
                    className="rounded-xl bg-amber-600 px-3 py-2 text-xs font-bold text-white inline-flex items-center gap-1"
                  >
                    {copiedManage ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    Nusxa
                  </button>
                </div>
                <Link
                  href={`/${invitation.slug}/manage?token=${encodeURIComponent(
                    manageToken
                  )}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:underline pt-1"
                >
                  Boshqaruv paneliga kirish
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        ) : (
          /* Unpaid Checkout Card */
          <div className="rounded-3xl border border-stone-200 bg-white p-7 shadow-lg space-y-6">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-900">
                <CreditCard className="h-3.5 w-3.5" />
                To‘lov va Avtomatik Faollashtirish
              </span>
              <h1 className="pt-2 font-serif text-2xl font-bold">
                {invitation.groom_name} &amp; {invitation.bride_name}
              </h1>
              <p className="text-xs text-stone-500">
                Ssilka: <span className="font-mono">/{invitation.slug}</span>
              </p>
            </div>

            <div className="rounded-2xl bg-stone-50 border border-stone-200 p-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-stone-500">Tarif:</span>
                <span className="font-bold">{tier.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Dizayn shabloni:</span>
                <span className="font-bold">{tpl?.name}</span>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-2.5">
                <span className="font-semibold">To‘lov summasi:</span>
                <span className="text-lg font-extrabold text-stone-950">
                  {invitation.price.toLocaleString("en-US")} so‘m
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                To‘lov usulini tanlang
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {paymentUrls?.clickUrl ? (
                  <a
                    href={paymentUrls.clickUrl}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-[#0073ff] py-4 px-5 text-sm font-bold text-white shadow hover:brightness-105 transition"
                  >
                    Click orqali to‘lash
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <div className="rounded-2xl border border-stone-200 bg-stone-50 py-3.5 px-4 text-center text-xs text-stone-500">
                    Click sozlanmagan (.env ga CLICK_SERVICE_ID / CLICK_MERCHANT_ID kiriting)
                  </div>
                )}

                {paymentUrls?.paymeUrl ? (
                  <a
                    href={paymentUrls.paymeUrl}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-[#00cccc] py-4 px-5 text-sm font-bold text-stone-950 shadow hover:brightness-105 transition"
                  >
                    Payme orqali to‘lash
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <div className="rounded-2xl border border-stone-200 bg-stone-50 py-3.5 px-4 text-center text-xs text-stone-500">
                    Payme sozlanmagan (.env ga PAYME_MERCHANT_ID kiriting)
                  </div>
                )}
              </div>

              {paymentUrls?.demoEnabled && (
                <div className="pt-3 border-t border-stone-100 space-y-2">
                  <p className="text-[11px] text-stone-500 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                    Ishlab chiqish / test rejimi: Click/Payme webhookni simulyatsiya qilish
                  </p>
                  <button
                    type="button"
                    onClick={handleDemoPayment}
                    disabled={demoPaying}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl bg-stone-900 py-3.5 text-sm font-bold text-amber-300 hover:bg-stone-800 transition"
                  >
                    {demoPaying ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Faollashtirilmoqda...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="h-4 w-4" />
                        Test To‘lovini Tasdiqlash (is_paid = true)
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-stone-400 pt-2">
              <span>To‘lovdan so‘ng sahifani yangilang</span>
              <button
                type="button"
                onClick={fetchCheckoutInfo}
                className="font-semibold text-stone-700 hover:underline"
              >
                Holatni tekshirish
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
