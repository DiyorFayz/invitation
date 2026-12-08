"use client";

import { Calendar, Clock, Heart, MapPin } from "lucide-react";
import { InvitationData, formatUzDate } from "@/types/invitation";
import { Countdown } from "@/components/shared/Countdown";
import { AudioPlayer } from "@/components/shared/AudioPlayer";
import { MapButton } from "@/components/shared/MapButton";
import { RsvpForm } from "@/components/shared/RsvpForm";

interface Props {
  data: InvitationData;
  isPreview?: boolean;
}

/**
 * Premium 3: Soft Champagne — Issiq shampan ranglari
 */
export function PrmTemplate3({ data, isPreview = false }: Props) {
  const { dateStr, timeStr, dayName } = formatUzDate(data.wedding_date);
  const images = (data.images || []).slice(0, 4);
  const heroImg = images[0];
  const gallery = images.slice(1);

  return (
    <div className="min-h-screen w-full bg-[#ece0cf] flex justify-center sm:py-8 sm:px-4">
      <div className="w-full max-w-[430px] bg-gradient-to-b from-[#fdf9f4] via-[#f8efe3] to-[#f1e1cd] text-[#452e16] sm:rounded-[34px] shadow-2xl border border-amber-200/80 overflow-hidden px-5 py-8 space-y-6">
        <div className="text-center space-y-2 pt-2">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700 border border-amber-200">
            <Heart className="h-4 w-4 fill-amber-500/30" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.26em] text-amber-700 font-semibold">
            Save The Date
          </p>
          <h1 className="font-serif text-4xl font-semibold text-[#3d2812]">
            {data.groom_name} <span className="italic font-normal text-amber-700">&amp;</span>{" "}
            {data.bride_name}
          </h1>
          <p className="text-xs font-medium text-amber-800/70">
            {dateStr} • {timeStr}
          </p>
        </div>

        <AudioPlayer musicUrl={data.music_url} variant="light" />

        {heroImg && (
          <div className="rounded-[28px] bg-white p-2.5 shadow-lg border border-amber-100">
            <div className="aspect-[4/5] overflow-hidden rounded-[22px]">
              <img
                src={heroImg}
                alt={`${data.groom_name} & ${data.bride_name}`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}

        <div className="rounded-3xl bg-white/80 border border-amber-200/80 p-6 text-center shadow-sm">
          <p className="text-sm leading-relaxed text-[#5b4125] whitespace-pre-line">
            {data.invitation_text}
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-center text-[11px] uppercase tracking-[0.24em] text-amber-800/75 font-semibold">
            To‘ygacha qolgan vaqt
          </p>
          <Countdown targetDate={data.wedding_date} variant="champagne" />
        </div>

        <div className="rounded-3xl bg-white/85 border border-amber-200 p-5 shadow-sm space-y-3.5">
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-amber-700 shrink-0" />
            <div>
              <p className="text-[11px] text-amber-700/70 uppercase">Sana</p>
              <p className="text-sm font-bold">
                {dateStr} {dayName ? `(${dayName})` : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-amber-700 shrink-0" />
            <div>
              <p className="text-[11px] text-amber-700/70 uppercase">Vaqt</p>
              <p className="text-sm font-bold">{timeStr}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-amber-700 shrink-0" />
            <div>
              <p className="text-[11px] text-amber-700/70 uppercase">Manzil</p>
              <p className="text-sm font-bold">{data.restaurant_name}</p>
            </div>
          </div>
          <MapButton
            mapUrl={data.map_url}
            restaurantName={data.restaurant_name}
            className="bg-amber-800 text-amber-50 hover:bg-amber-900"
          />
        </div>

        {gallery.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-center font-serif text-lg font-semibold text-amber-900">
              Galereya
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {gallery.map((img, i) => (
                <div
                  key={i}
                  className={`overflow-hidden rounded-2xl border-2 border-white shadow-sm ${
                    gallery.length === 3 && i === 2 ? "col-span-2 aspect-[16/9]" : "aspect-square"
                  }`}
                >
                  <img
                    src={img}
                    alt={`Galereya ${i + 2}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <RsvpForm slug={data.slug} isPreview={isPreview} variant="champagne" />

        <footer className="pb-4 text-center text-xs text-amber-800/60">
          Mehr va muhabbat bilan, {data.groom_name} &amp; {data.bride_name}
        </footer>
      </div>
    </div>
  );
}
