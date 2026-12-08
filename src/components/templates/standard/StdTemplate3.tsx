"use client";

import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { InvitationData, formatUzDate } from "@/types/invitation";

interface Props {
  data: InvitationData;
  isPreview?: boolean;
}

/**
 * Standart 3: Modern Typography — Zamonaviy shriftlar
 */
export function StdTemplate3({ data }: Props) {
  const { dateStr, timeStr, dayName } = formatUzDate(data.wedding_date);
  const heroImg = data.images?.[0];
  const mapHref =
    data.map_url && /^https?:\/\//i.test(data.map_url)
      ? data.map_url
      : `https://maps.google.com/?q=${encodeURIComponent(data.restaurant_name)}`;

  return (
    <div className="min-h-screen w-full bg-slate-200 flex justify-center sm:py-8 sm:px-4">
      <div className="w-full max-w-[430px] bg-white text-slate-950 sm:rounded-[32px] shadow-2xl overflow-hidden flex flex-col border border-slate-200">
        {/* Bold Editorial Top */}
        <div className="border-b border-slate-900 px-6 pt-10 pb-6">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">
            <span>Wedding Day</span>
            <span>{timeStr}</span>
          </div>

          <h1 className="mt-5 text-[42px] font-black uppercase leading-[0.95] tracking-tight text-slate-950">
            {data.groom_name}
            <span className="block text-slate-400 font-light my-1">&amp;</span>
            {data.bride_name}
          </h1>
        </div>

        {/* Hero Photo */}
        {heroImg && (
          <div className="p-5 pb-0">
            <div className="aspect-[16/11] w-full overflow-hidden rounded-2xl bg-slate-100">
              <img
                src={heroImg}
                alt={`${data.groom_name} & ${data.bride_name}`}
                className="h-full w-full object-cover grayscale-[15%]"
              />
            </div>
          </div>
        )}

        {/* Message */}
        <div className="px-6 py-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">
            Taklifnoma
          </p>
          <p className="text-[15px] leading-relaxed text-slate-700 whitespace-pre-line">
            {data.invitation_text}
          </p>
        </div>

        {/* Structured Grid Info */}
        <div className="mx-6 mb-8 border-t border-b border-slate-900 divide-y divide-slate-200">
          <div className="py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-slate-500 text-xs uppercase tracking-wider font-semibold">
              <CalendarDays className="h-4 w-4 text-slate-900" />
              Sana
            </div>
            <div className="text-right text-sm font-bold text-slate-900">
              {dateStr} {dayName ? `(${dayName})` : ""}
            </div>
          </div>

          <div className="py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-slate-500 text-xs uppercase tracking-wider font-semibold">
              <MapPin className="h-4 w-4 text-slate-900" />
              Manzil
            </div>
            <div className="text-right text-sm font-bold text-slate-900 max-w-[60%]">
              {data.restaurant_name}
            </div>
          </div>
        </div>

        <div className="px-6 pb-9 mt-auto">
          <a
            href={mapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-2xl bg-slate-950 px-5 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
          >
            <span>Xaritadan manzilni ochish</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
