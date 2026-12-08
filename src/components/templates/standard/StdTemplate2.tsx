"use client";

import { Calendar, Clock, Flower2, MapPin } from "lucide-react";
import { InvitationData, formatUzDate } from "@/types/invitation";
import { MapButton } from "@/components/shared/MapButton";

interface Props {
  data: InvitationData;
  isPreview?: boolean;
}

/**
 * Standart 2: Floral Pastel — Nafis gul bezaklari
 */
export function StdTemplate2({ data }: Props) {
  const { dateStr, timeStr, dayName } = formatUzDate(data.wedding_date);
  const heroImg = data.images?.[0];

  return (
    <div className="min-h-screen w-full bg-[#f9e7ec] flex justify-center sm:py-8 sm:px-4">
      <div className="w-full max-w-[430px] bg-gradient-to-b from-[#fff8fa] via-[#fff2f5] to-[#fce7ed] text-[#4a2632] sm:rounded-[32px] shadow-2xl border border-rose-200/80 overflow-hidden relative flex flex-col">
        {/* Decorative Floral Accents */}
        <div className="pointer-events-none absolute -top-10 -left-10 h-40 w-40 rounded-full bg-rose-200/40 blur-2xl" />
        <div className="pointer-events-none absolute -top-8 -right-8 h-36 w-36 rounded-full bg-pink-200/40 blur-2xl" />

        <div className="relative px-6 pt-10 pb-6 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 text-rose-500 border border-rose-200">
            <Flower2 className="h-5 w-5" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.26em] text-rose-500 font-semibold">
            Baxtli Kunimizga Taklif
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#3f1c28]">
            {data.groom_name}
          </h1>
          <p className="my-1 font-serif text-xl italic text-rose-500">va</p>
          <h1 className="font-serif text-4xl font-bold text-[#3f1c28]">
            {data.bride_name}
          </h1>
        </div>

        {heroImg && (
          <div className="px-7">
            <div className="aspect-square w-full overflow-hidden rounded-full border-[6px] border-white shadow-lg ring-2 ring-rose-200/70">
              <img
                src={heroImg}
                alt={`${data.groom_name} & ${data.bride_name}`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}

        <div className="px-7 py-7 text-center">
          <p className="text-sm leading-relaxed text-[#5c3744] whitespace-pre-line">
            {data.invitation_text}
          </p>
        </div>

        <div className="mx-6 mb-8 rounded-3xl bg-white/85 border border-rose-200 p-5 shadow-sm space-y-3.5">
          <div className="flex items-center gap-3 rounded-xl bg-rose-50/70 p-3">
            <Calendar className="h-5 w-5 text-rose-500 shrink-0" />
            <div>
              <p className="text-[11px] text-rose-500 font-medium">To‘y sanasi</p>
              <p className="text-sm font-bold text-[#3f1c28]">
                {dateStr} {dayName ? `• ${dayName}` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-rose-50/70 p-3">
            <Clock className="h-5 w-5 text-rose-500 shrink-0" />
            <div>
              <p className="text-[11px] text-rose-500 font-medium">Soat</p>
              <p className="text-sm font-bold text-[#3f1c28]">{timeStr}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-rose-50/70 p-3">
            <MapPin className="h-5 w-5 text-rose-500 shrink-0" />
            <div>
              <p className="text-[11px] text-rose-500 font-medium">Tantana maskani</p>
              <p className="text-sm font-bold text-[#3f1c28]">
                {data.restaurant_name}
              </p>
            </div>
          </div>

          <MapButton
            mapUrl={data.map_url}
            restaurantName={data.restaurant_name}
            className="bg-rose-500 text-white hover:bg-rose-600 shadow-sm"
          />
        </div>

        <footer className="mt-auto pb-8 text-center text-xs text-rose-400 font-medium">
          Tashrifingizdan behad mamnun bo‘lamiz!
        </footer>
      </div>
    </div>
  );
}
