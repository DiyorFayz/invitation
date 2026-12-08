import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { getInvitationBySlug, getRsvpsForInvitation } from "@/lib/db";
import { ManageDashboardClient } from "@/components/manage/ManageDashboardClient";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ token?: string }>;
}

export default async function ManageInvitationPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const { token } = await searchParams;

  const invitation = await getInvitationBySlug(slug, true);
  if (!invitation || !invitation.id) {
    notFound();
  }

  if (!token || token !== invitation.manage_token) {
    return (
      <div className="min-h-screen bg-[#faf8f5] flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-3xl border border-rose-200 bg-white p-7 text-center space-y-4 shadow-sm">
          <ShieldAlert className="mx-auto h-11 w-11 text-rose-500" />
          <h1 className="font-serif text-xl font-bold text-stone-900">
            Kirish rad etildi
          </h1>
          <p className="text-sm text-stone-600">
            Boshqaruv panelini ochish uchun maxfiy kalit (<code>token</code>)
            noto‘g‘ri yoki ko‘rsatilmagan. To‘lovdan so‘ng berilgan maxsus
            ssilkadan foydalaning.
          </p>
          <Link
            href={`/${slug}`}
            className="inline-flex items-center justify-center rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-bold text-white"
          >
            Taklifnomaga qaytish
          </Link>
        </div>
      </div>
    );
  }

  const rsvps = await getRsvpsForInvitation(invitation.id);

  // Strip manage_token before passing to client component
  const { manage_token: _omit, ...safeInvitation } = invitation;
  void _omit;

  return <ManageDashboardClient invitation={safeInvitation} rsvps={rsvps} />;
}
