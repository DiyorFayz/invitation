import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lock, CreditCard, ArrowRight } from "lucide-react";
import { getInvitationBySlug } from "@/lib/db";
import { TIERS, formatUzDate } from "@/types/invitation";
import { TemplateRenderer } from "@/components/shared/TemplateRenderer";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const invitation = await getInvitationBySlug(slug);

  if (!invitation) {
    return {
      title: "Taklifnoma topilmadi | Taklifnoma.uz",
    };
  }

  const { dateStr, timeStr } = formatUzDate(invitation.wedding_date);
  const title = `${invitation.groom_name} & ${invitation.bride_name} — Nikoh to‘yi taklifnomasi`;
  const description = `${dateStr}, soat ${timeStr} • ${invitation.restaurant_name}. Sizni baxtli kunimizda kutib qolamiz!`;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const mainImage = invitation.images?.[0];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${invitation.slug}`,
      type: "website",
      locale: "uz_UZ",
      ...(mainImage
        ? {
            images: [
              {
                url: mainImage,
                width: 1200,
                height: 630,
                alt: `${invitation.groom_name} & ${invitation.bride_name}`,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: mainImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(mainImage ? { images: [mainImage] } : {}),
    },
  };
}

export default async function InvitationPublicPage({ params }: PageProps) {
  const { slug } = await params;
  const invitation = await getInvitationBySlug(slug);

  if (!invitation) {
    notFound();
  }

  if (!invitation.is_paid) {
    const tier = TIERS[invitation.tier];
    return (
      <div className="min-h-screen bg-stone-950 text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-stone-900 p-7 text-center space-y-5 shadow-2xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300 border border-amber-400/30">
            <Lock className="h-7 w-7" />
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-2xl font-bold">
              Taklifnoma hali faollashtirilmagan
            </h1>
            <p className="text-sm text-stone-400 leading-relaxed">
              <strong className="text-white">
                {invitation.groom_name} &amp; {invitation.bride_name}
              </strong>{" "}
              uchun yaratilgan ushbu taklifnoma to‘lov amalga oshirilgandan so‘ng
              avtomatik ravishda ochiladi.
            </p>
          </div>

          <div className="rounded-2xl bg-black/30 border border-white/10 p-4 text-xs space-y-1.5">
            <div className="flex justify-between text-stone-400">
              <span>Tarif:</span>
              <span className="font-semibold text-white">{tier.name}</span>
            </div>
            <div className="flex justify-between text-stone-400">
              <span>To‘lov summasi:</span>
              <span className="font-bold text-amber-300">{tier.priceLabel}</span>
            </div>
          </div>

          <Link
            href={`/checkout?slug=${encodeURIComponent(invitation.slug)}`}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 py-3.5 text-sm font-bold text-stone-950 hover:bg-amber-300 transition"
          >
            <CreditCard className="h-4 w-4" />
            To‘lovni amalga oshirish
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return <TemplateRenderer data={invitation} />;
}
