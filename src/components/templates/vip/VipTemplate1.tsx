"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Crown, MapPin, Sparkles, X } from "lucide-react";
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
 * VIP 1: Imperial Velvet — Animatsiyali premium dizayn
 */
export function VipTemplate1({ data, isPreview = false }: Props) {
  const { dateStr, timeStr, dayName } = formatUzDate(data.wedding_date);
  const images = (data.images || []).slice(0, 8);
  const heroImg = images[0];
  const gallery = images.slice(1);
  const timeline = data.timeline || [];
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <div className="min-h-screen w-full bg-[#160509] flex justify-center sm:py-8 sm:px-4">
      <div className="w-full max-w-[430px] relative bg-gradient-to-b from-[#2b0913] via-[#3d0e1d] to-[#1d050d] text-amber-50 sm:rounded-[36px] shadow-2xl border border-amber-400/35 overflow-hidden px-5 py-8 space-y-7">
        {/* Shimmering Velvet Glow */}
        <motion.div
          animate={{ opacity: [0.2, 0.45, 0.2], scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl"
        />

        {/* Animated Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative text-center space-y-2.5 pt-2"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.28em] text-amber-300">
            <Crown className="h-3.5 w-3.5" />
            VIP Imperial Edition
          </div>
          <h1 className="pt-2 font-serif text-[40px] font-bold leading-[1.1] text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-yellow-500">
            {data.groom_name}
            <span className="block text-xl font-normal italic text-rose-200/80 my-1">
              &amp;
            </span>
            {data.bride_name}
          </h1>
          <p className="text-xs tracking-[0.22em] uppercase text-rose-200/80">
            {dateStr} • {timeStr}
          </p>
        </motion.div>

        <AudioPlayer musicUrl={data.music_url} variant="velvet" />

        {/* Hero Image with Reveal */}
        {heroImg && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border-2 border-amber-400/40 p-1.5 bg-gradient-to-b from-amber-300/20 to-transparent shadow-2xl"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-[20px]">
              <img
                src={heroImg}
                alt={`${data.groom_name} & ${data.bride_name}`}
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        )}

        {/* Invitation Text */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl border border-amber-400/25 bg-rose-950/50 p-6 text-center backdrop-blur-md"
        >
          <Sparkles className="mx-auto mb-2.5 h-5 w-5 text-amber-300" />
          <p className="text-sm leading-relaxed text-amber-50/90 whitespace-pre-line">
            {data.invitation_text}
          </p>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-2"
        >
          <p className="text-center text-[11px] uppercase tracking-[0.26em] text-amber-300">
            Tantanali daqiqalargacha
          </p>
          <Countdown targetDate={data.wedding_date} variant="velvet" />
        </motion.div>

        {/* Event Timeline (VIP) */}
        {timeline.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-amber-400/25 bg-rose-950/45 p-5 space-y-4"
          >
            <h3 className="text-center font-serif text-xl font-bold text-amber-200">
              Oqshom Dasturi
            </h3>
            <div className="relative pl-5 border-l border-amber-400/35 space-y-5">
              {timeline.map((item, idx) => (
                <motion.div
                  key={item.id || idx}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="relative"
                >
                  <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full bg-amber-400 ring-4 ring-[#2b0913]" />
                  <span className="inline-block rounded-md bg-amber-400/15 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                    {item.time}
                  </span>
                  <h4 className="mt-1 text-sm font-semibold text-amber-50">
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className="mt-0.5 text-xs text-rose-200/75">
                      {item.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Venue & Time */}
        <div className="rounded-3xl border border-amber-400/25 bg-rose-950/55 p-5 space-y-3.5">
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-amber-300 shrink-0" />
            <div>
              <p className="text-[11px] text-rose-200/70">Sana</p>
              <p className="text-sm font-semibold">
                {dateStr} {dayName ? `(${dayName})` : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-amber-300 shrink-0" />
            <div>
              <p className="text-[11px] text-rose-200/70">Vaqt</p>
              <p className="text-sm font-semibold">{timeStr}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-amber-300 shrink-0" />
            <div>
              <p className="text-[11px] text-rose-200/70">Manzil</p>
              <p className="text-sm font-semibold">{data.restaurant_name}</p>
            </div>
          </div>
          <MapButton
            mapUrl={data.map_url}
            restaurantName={data.restaurant_name}
            className="bg-gradient-to-r from-amber-300 to-amber-500 text-stone-950 font-bold shadow-lg hover:brightness-105"
          />
        </div>

        {/* Extended Gallery (up to 8 images total) */}
        {gallery.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-center font-serif text-xl font-bold text-amber-200">
              Sevgi Hikoyamiz Galereyasi
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {gallery.map((img, i) => (
                <motion.button
                  key={i}
                  type="button"
                  onClick={() => setSelectedImg(img)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="overflow-hidden rounded-2xl border border-amber-400/30 aspect-square bg-black/20"
                >
                  <img
                    src={img}
                    alt={`Galereya ${i + 2}`}
                    className="h-full w-full object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </div>
        )}

        <RsvpForm slug={data.slug} isPreview={isPreview} variant="velvet" />

        <footer className="pb-4 text-center text-[11px] tracking-widest uppercase text-amber-200/50">
          Imperial Velvet • {data.groom_name} &amp; {data.bride_name}
        </footer>
      </div>

      {/* Lightbox Modal */}
      {selectedImg && (
        <div
          onClick={() => setSelectedImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <button
            type="button"
            onClick={() => setSelectedImg(null)}
            className="absolute top-5 right-5 rounded-full bg-white/15 p-2 text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={selectedImg}
            alt="Katta rasm"
            className="max-h-[85vh] max-w-full rounded-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
