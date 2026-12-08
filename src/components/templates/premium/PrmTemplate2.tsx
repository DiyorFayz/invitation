"use client";

import { Calendar, Clock, Crown, MapPin } from "lucide-react";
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
 * Premium 2: Royal Emerald — To‘q yashil va zarhal uslub
 */
export function PrmTemplate2({ data, isPreview = false }: Props) {
  const { dateStr, timeStr, dayName } = formatUzDate(data.wedding_date);
  const images = (data.images || []).slice(0, 4);
  const heroImg = images[0];
  const gallery = images.slice(1);

  return (
    <div className="min-h-screen w-full bg-[#031711] flex justify-center sm:py-8 sm:px-4">
      <div className="w-full max-w-[430px] bg-gradient-to-b from-[#06281e] via-[#0a382b] to-[#052018] text-emerald-50 sm:rounded-[34px] shadow-2xl border-2 border-amber-300/35 overflow-hidden px-5 py-8 space-y-6">
        {/* Ornate Royal Border Frame */}
        <div className="rounded-3xl border border-amber-300/30 p-6 text-center bg-emerald-950/40 space-y-3">
          <Crown className="mx-auto h-7 w-7 text-amber-300" />
          <p className="text-[11px] uppercase tracking-[0.28em] text-amber-300 font-semibold">
            Qirollik Taklifnomasi
          </p>
          <h1 className="font-serif text-4xl font-bold text-amber-100 leading-tight">
            {data.groom_name}
            <span className="block text-lg font-normal italic text-amber-300 my-1">
              hamda
            </span>
            {data.bride_name}
          </h1>
          <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
          <p className="text-xs text-emerald-200/80">
            {dateStr} • {timeStr}
          </p>
        </div>

        <AudioPlayer musicUrl={data.music_url} variant="emerald" />

        {heroImg && (
          <div className="relative rounded-3xl overflow-hidden border-2 border-amber-300/40 shadow-xl aspect-[4/5]">
            <img
              src={heroImg}
              alt={`${data.groom_name} & ${data.bride_name}`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#06281e] to-transparent" />
          </div>
        )}

        <div className="rounded-3xl border border-amber-300/25 bg-emerald-950/50 p-6 text-center">
          <p className="text-sm leading-relaxed text-emerald-50/90 whitespace-pre-line">
            {data.invitation_text}
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-center text-[11px] uppercase tracking-[0.25em] text-amber-300">
            Tantanagacha qolgan vaqt
          </p>
          <Countdown targetDate={data.wedding_date} variant="emerald" />
        </div>

        <div className="rounded-3xl border border-amber-300/25 bg-emerald-950/55 p-5 space-y-3.5">
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-amber-300 shrink-0" />
            <div>
              <p className="text-[11px] text-emerald-200/70">Sana</p>
              <p className="text-sm font-semibold text-amber-100">
                {dateStr} {dayName ? `(${dayName})` : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-amber-300 shrink-0" />
            <div>
              <p className="text-[11px] text-emerald-200/70">Boshlanish vaqti</p>
              <p className="text-sm font-semibold text-amber-100">{timeStr}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-amber-300 shrink-0" />
            <div>
              <p className="text-[11px] text-emerald-200/70">To‘yxona</p>
              <p className="text-sm font-semibold text-amber-100">
                {data.restaurant_name}
              </p>
            </div>
          </div>
          <MapButton
            mapUrl={data.map_url}
            restaurantName={data.restaurant_name}
            className="bg-amber-400 text-emerald-950 font-bold hover:bg-amber-300"
          />
        </div>

        {gallery.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-center font-serif text-lg font-semibold text-amber-200">
              Fotoalbom
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {gallery.map((img, i) => (
                <div
                  key={i}
                  className={`overflow-hidden rounded-2xl border border-amber-300/30 ${
                    gallery.length === 3 && i === 2 ? "col-span-2 aspect-[16/9]" : "aspect-square"
                  }`}
                >
                  <img
                    src={img}
                    alt={`Foto ${i + 2}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <RsvpForm slug={data.slug} isPreview={isPreview} variant="emerald" />

        <footer className="pb-4 text-center text-[11px] uppercase tracking-widest text-amber-200/60">
          Sizni hurmat bilan kutib qolamiz
        </footer>
      </div>
    </div>
  );
}
