"use client";

import { Calendar, Clock, MapPin } from "lucide-react";
import { InvitationData, formatUzDate } from "@/types/invitation";
import { MapButton } from "@/components/shared/MapButton";

interface Props {
  data: InvitationData;
  isPreview?: boolean;
}

/**
 * Standart 1: Classic Ivory — Sokin minimalizm
 */
export function StdTemplate1({ data }: Props) {
  const { dateStr, timeStr, dayName } = formatUzDate(data.wedding_date);
  const heroImg = data.images?.[0];

  return (
    <div className="min-h-screen w-full bg-[#ebe4d8] flex justify-center sm:py-8 sm:px-4">
      <div className="w-full max-w-[430px] bg-[#faf7f2] text-[#2c2520] sm:rounded-[32px] shadow-2xl border border-[#e3d9c6] overflow-hidden flex flex-col">
        {/* Top ornamental header */}
        <div className="px-6 pt-10 pb-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#8c6d46] font-medium">
            Nikoh To‘yi Taklifnomasi
          </p>
          <div className="mx-auto my-3 h-px w-16 bg-[#c9b79c]" />
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#2c2520] leading-tight">
            {data.groom_name}
            <span className="block my-1 text-2xl italic font-normal text-[#8c6d46]">
              &amp;
            </span>
            {data.bride_name}
          </h1>
        </div>

        {/* Single Photo */}
        {heroImg && (
          <div className="px-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border-4 border-white shadow-md">
              <img
                src={heroImg}
                alt={`${data.groom_name} & ${data.bride_name}`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}

        {/* Invitation Text */}
        <div className="px-7 py-7 text-center">
          <p className="text-sm leading-relaxed text-[#52463d] whitespace-pre-line">
            {data.invitation_text}
          </p>
        </div>

        {/* Date & Venue Card */}
        <div className="mx-6 mb-8 rounded-2xl border border-[#dfd3bf] bg-white/80 p-5 space-y-4">
          <div className="flex items-start gap-3">
            <Calendar className="h-5 w-5 text-[#8c6d46] shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8c6d46]">
                Sana
              </p>
              <p className="text-sm font-semibold text-[#2c2520]">
                {dateStr} {dayName ? `(${dayName})` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-[#8c6d46] shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8c6d46]">
                Boshlanish vaqti
              </p>
              <p className="text-sm font-semibold text-[#2c2520]">{timeStr}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-[#8c6d46] shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8c6d46]">
                Manzil
              </p>
              <p className="text-sm font-semibold text-[#2c2520]">
                {data.restaurant_name}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <MapButton
              mapUrl={data.map_url}
              restaurantName={data.restaurant_name}
              className="bg-[#8c6d46] text-white hover:bg-[#775b39]"
            />
          </div>
        </div>

        <footer className="mt-auto pb-8 text-center text-[11px] tracking-widest uppercase text-[#9d8c78]">
          Hurmat bilan, {data.groom_name} va {data.bride_name}
        </footer>
      </div>
    </div>
  );
}
