"use client";

import Link from "next/link";
import * as XLSX from "xlsx";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  Users,
  XCircle,
  Crown,
} from "lucide-react";
import { InvitationData, RsvpEntry, TIERS } from "@/types/invitation";

interface ManageDashboardClientProps {
  invitation: InvitationData;
  rsvps: RsvpEntry[];
}

export function ManageDashboardClient({
  invitation,
  rsvps,
}: ManageDashboardClientProps) {
  const tier = TIERS[invitation.tier];
  const attendingRsvps = rsvps.filter((r) => r.will_attend);
  const declinedRsvps = rsvps.filter((r) => !r.will_attend);
  const totalGuestsCount = attendingRsvps.reduce(
    (sum, r) => sum + (r.guests_count || 1),
    0
  );

  const handleExportExcel = () => {
    const rows = rsvps.map((r, index) => ({
      "#": index + 1,
      "Mehmon ismi": r.guest_name,
      Holati: r.will_attend ? "Keladi" : "Kela olmaydi",
      "Kishilar soni": r.will_attend ? r.guests_count : 0,
      "Tilak / Izoh": r.message || "",
      "Yuborilgan vaqt": new Date(r.created_at).toLocaleString("uz-UZ"),
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Mehmonlar");
    XLSX.writeFile(workbook, `${invitation.slug}-mehmonlar.xlsx`);
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 py-8 px-4">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/${invitation.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Taklifnomaga qaytish
          </Link>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
              {tier.name}
            </span>
            <Link
              href={`/${invitation.slug}`}
              className="inline-flex items-center gap-1 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-stone-50"
            >
              Ommaviy ssilka
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Header Card */}
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Mijoz boshqaruv paneli (RSVP)
            </p>
            <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-bold">
              {invitation.groom_name} &amp; {invitation.bride_name}
            </h1>
            <p className="mt-0.5 text-xs text-stone-500">
              Havola: <span className="font-mono">/{invitation.slug}</span>
            </p>
          </div>

          {tier.hasExcelExport ? (
            <button
              type="button"
              onClick={handleExportExcel}
              disabled={rsvps.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-emerald-800 transition disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              Excel (.xlsx) yuklab olish
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
              <Crown className="h-4 w-4 text-amber-600 shrink-0" />
              <span>Excel eksport faqat VIP tarifida mavjud</span>
            </div>
          )}
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-5">
            <div className="flex items-center justify-between text-stone-500 text-xs font-semibold">
              <span>Jami javoblar</span>
              <Users className="h-4 w-4 text-stone-700" />
            </div>
            <p className="mt-2 text-3xl font-extrabold">{rsvps.length}</p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
            <div className="flex items-center justify-between text-emerald-700 text-xs font-semibold">
              <span>Keladigan mehmonlar soni</span>
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-emerald-900">
              {totalGuestsCount}{" "}
              <span className="text-sm font-medium">
                ({attendingRsvps.length} ta ariza)
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5">
            <div className="flex items-center justify-between text-rose-700 text-xs font-semibold">
              <span>Kela olmaydiganlar</span>
              <XCircle className="h-4 w-4" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-rose-900">
              {declinedRsvps.length}
            </p>
          </div>
        </div>

        {/* RSVP List */}
        <div className="rounded-3xl border border-stone-200 bg-white overflow-hidden shadow-sm">
          <div className="border-b border-stone-200 px-6 py-4">
            <h2 className="font-serif text-lg font-bold">
              Mehmonlar ro‘yxati
            </h2>
          </div>

          {!tier.hasRsvp ? (
            <div className="p-8 text-center text-sm text-stone-500">
              Standart tarifda RSVP (mehmonlar tasdig‘i) funksiyasi mavjud emas.
            </div>
          ) : rsvps.length === 0 ? (
            <div className="p-8 text-center text-sm text-stone-500">
              Hozircha mehmonlardan javob kelib tushmagan.
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {rsvps.map((entry) => (
                <div
                  key={entry.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-stone-900">
                        {entry.guest_name}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          entry.will_attend
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {entry.will_attend
                          ? `Keladi (${entry.guests_count} kishi)`
                          : "Kela olmaydi"}
                      </span>
                    </div>
                    {entry.message && (
                      <p className="text-xs text-stone-600 italic">
                        “{entry.message}”
                      </p>
                    )}
                  </div>
                  <span className="text-[11px] text-stone-400 shrink-0">
                    {new Date(entry.created_at).toLocaleString("uz-UZ")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
