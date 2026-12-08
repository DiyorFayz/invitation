"use client";

import { Calendar, Clock, MapPin, Sparkles } from "lucide-react";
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
 * Premium 1: Glassmorphism Gold — Shaffof oyna va oltin ranglar
 */
export function PrmTemplate1({ data, isPreview = false }: Props) {
  const { dateStr, timeStr, dayName } = formatUzDate(data.wedding_date);
  const images = (data.images || []).slice(0, 4);
  const heroImg = images[0];
  const gallery = images.slice(1);

  return (
    <div className="min-h-screen w-full bg-[#0e0b08] flex justify-center sm:py-8 sm:px-4">
      <div className="w-full max-w-[430px] relative bg-gradient-to-b from-[#1b150e] via-[#241b11] to-[#120e0a] text-amber-50 sm:rounded-[34px] shadow-2xl border border-amber-400/25 overflow-hidden px-5 py-8 space-y-6">
        {/* Ambient Golden Glows */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-56 w-56 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-40 -right-16 h-48 w-48 rounded-full bg-yellow-600/15 blur-3xl" />

        {/* Header */}
        <div className="relative text-center space-y-2 pt-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-amber-300">
            <Sparkles className="h-3 w-3" />
            Premium Nikoh Taklifnomasi
          </div>
          <h1 className="pt-2 font-serif text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 leading-tight">
            {data.groom_name}
            <span className="block text-xl font-normal italic text-amber-300/80 my-1">
              &amp;
            </span>
            {data.bride_name}
          </h1>
          <p className="text-xs text-amber-100/70 tracking-widest uppercase">
            {dateStr} • {timeStr}
          </p>
        </div>

        {/* Audio Player */}
        <AudioPlayer musicUrl={data.music_url} variant="gold" />

        {/* Main Hero Image */}
        {heroImg && (
          <div className="rounded-3xl border border-amber-400/30 bg-white/5 p-2 backdrop-blur-md shadow-xl">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl">
              <img
                src={heroImg}
                alt={`${data.groom_name} & ${data.bride_name}`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}

        {/* Invitation Text Glass Card */}
        <div className="rounded-3xl border border-amber-400/25 bg-white/10 p-6 text-center backdrop-blur-md shadow-lg">
          <p className="text-sm leading-relaxed text-amber-50/90 whitespace-pre-line">
            {data.invitation_text}
          </p>
        </div>

        {/* Countdown */}
        <div className="space-y-2">
          <p className="text-center text-[11px] uppercase tracking-[0.25em] text-amber-300/80">
            Baxtli kungacha qoldi
          </p>
          <Countdown targetDate={data.wedding_date} variant="gold" />
        </div>

        {/* Details Glass Card */}
        <div className="rounded-3xl border border-amber-400/25 bg-white/10 p-5 backdrop-blur-md space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] text-amber-200/70 uppercase">Sana</p>
              <p className="text-sm font-semibold">
                {dateStr} {dayName ? `(${dayName})` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] text-amber-200/70 uppercase">Vaqt</p>
              <p className="text-sm font-semibold">{timeStr}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] text-amber-200/70 uppercase">Manzil</p>
              <p className="text-sm font-semibold">{data.restaurant_name}</p>
            </div>
          </div>

          <MapButton
            mapUrl={data.map_url}
            restaurantName={data.restaurant_name}
            className="bg-gradient-to-r from-amber-400 to-yellow-500 text-stone-950 font-bold hover:brightness-105 shadow-lg"
          />
        </div>

        {/* Gallery (up to 4 images total) */}
        {gallery.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-center font-serif text-lg font-semibold text-amber-200">
              Baxtli lahzalar
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {gallery.map((img, i) => (
                <div
                  key={i}
                  className={`overflow-hidden rounded-2xl border border-amber-400/25 bg-white/5 ${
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

        {/* RSVP Form */}
        <RsvpForm slug={data.slug} isPreview={isPreview} variant="gold" />

        <footer className="pt-2 pb-4 text-center text-[11px] tracking-widest uppercase text-amber-200/50">
          {data.groom_name} &amp; {data.bride_name}
        </footer>
      </div>
    </div>
  );
}
