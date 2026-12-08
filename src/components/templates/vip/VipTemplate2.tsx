"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Leaf, MapPin, Sparkles } from "lucide-react";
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
 * VIP 2: Botanical Luxury — 3D effektli tabiat uslubi
 */
export function VipTemplate2({ data, isPreview = false }: Props) {
  const { dateStr, timeStr, dayName } = formatUzDate(data.wedding_date);
  const images = (data.images || []).slice(0, 8);
  const heroImg = images[0];
  const gallery = images.slice(1);
  const timeline = data.timeline || [];

  return (
    <div className="min-h-screen w-full bg-[#08150f] flex justify-center sm:py-8 sm:px-4">
      <div className="w-full max-w-[430px] relative bg-gradient-to-b from-[#0d2219] via-[#133224] to-[#091a12] text-emerald-50 sm:rounded-[36px] shadow-2xl border border-emerald-300/25 overflow-hidden px-5 py-8 space-y-7">
        {/* 3D Floating Botanical Orbs */}
        <motion.div
          animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-emerald-400/15 blur-2xl"
        />
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-1/3 -left-12 h-44 w-44 rounded-full bg-teal-300/10 blur-2xl"
        />

        {/* Header with 3D perspective */}
        <motion.div
          initial={{ opacity: 0, rotateX: 18, y: 20 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ duration: 0.75 }}
          style={{ transformPerspective: 800 }}
          className="text-center space-y-2.5 pt-2"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/35 bg-emerald-400/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-200">
            <Leaf className="h-3.5 w-3.5" />
            Botanical Luxury
          </div>
          <h1 className="pt-2 font-serif text-4xl font-bold text-emerald-50 leading-tight">
            {data.groom_name}
            <span className="block text-xl font-normal italic text-emerald-300 my-1">
              &amp;
            </span>
            {data.bride_name}
          </h1>
          <p className="text-xs text-emerald-200/75 tracking-widest uppercase">
            {dateStr} • {timeStr}
          </p>
        </motion.div>

        <AudioPlayer musicUrl={data.music_url} variant="emerald" />

        {/* 3D Layered Photo Card */}
        {heroImg && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ rotateY: 4, rotateX: -2, scale: 1.01 }}
            viewport={{ once: true }}
            style={{ transformPerspective: 900 }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
            className="relative rounded-[30px] border border-emerald-300/30 bg-emerald-900/30 p-2.5 shadow-2xl"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-[22px]">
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
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-emerald-300/25 bg-emerald-950/55 p-6 text-center backdrop-blur-md"
        >
          <Sparkles className="mx-auto mb-2 h-4 w-4 text-emerald-300" />
          <p className="text-sm leading-relaxed text-emerald-50/90 whitespace-pre-line">
            {data.invitation_text}
          </p>
        </motion.div>

        {/* Countdown */}
        <div className="space-y-2">
          <p className="text-center text-[11px] uppercase tracking-[0.24em] text-emerald-300">
            Uchrashuvimizga qoldi
          </p>
          <Countdown targetDate={data.wedding_date} variant="botanical" />
        </div>

        {/* Timeline */}
        {timeline.length > 0 && (
          <div className="rounded-3xl border border-emerald-300/25 bg-emerald-950/50 p-5 space-y-4">
            <h3 className="text-center font-serif text-xl font-semibold text-emerald-200">
              Kun Tartibi &amp; Love Story
            </h3>
            <div className="space-y-3">
              {timeline.map((item, idx) => (
                <motion.div
                  key={item.id || idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="rounded-2xl border border-emerald-300/20 bg-emerald-900/30 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-300">
                      {item.time}
                    </span>
                    <Leaf className="h-3.5 w-3.5 text-emerald-400/70" />
                  </div>
                  <h4 className="mt-1 text-sm font-semibold text-emerald-50">
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className="mt-0.5 text-xs text-emerald-200/75">
                      {item.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Venue */}
        <div className="rounded-3xl border border-emerald-300/25 bg-emerald-950/60 p-5 space-y-3.5">
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-emerald-300 shrink-0" />
            <div>
              <p className="text-[11px] text-emerald-200/70">Sana</p>
              <p className="text-sm font-semibold">
                {dateStr} {dayName ? `(${dayName})` : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-emerald-300 shrink-0" />
            <div>
              <p className="text-[11px] text-emerald-200/70">Vaqt</p>
              <p className="text-sm font-semibold">{timeStr}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-emerald-300 shrink-0" />
            <div>
              <p className="text-[11px] text-emerald-200/70">Manzil</p>
              <p className="text-sm font-semibold">{data.restaurant_name}</p>
            </div>
          </div>
          <MapButton
            mapUrl={data.map_url}
            restaurantName={data.restaurant_name}
            className="bg-emerald-300 text-emerald-950 font-bold hover:bg-emerald-200"
          />
        </div>

        {/* 3D Hover Gallery */}
        {gallery.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-center font-serif text-xl font-semibold text-emerald-200">
              Galereya ({images.length} ta surat)
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {gallery.map((img, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.04, rotateZ: i % 2 === 0 ? 1.5 : -1.5 }}
                  className="overflow-hidden rounded-2xl border border-emerald-300/30 aspect-square shadow-md"
                >
                  <img
                    src={img}
                    alt={`Botanical foto ${i + 2}`}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        <RsvpForm slug={data.slug} isPreview={isPreview} variant="botanical" />

        <footer className="pb-4 text-center text-[11px] uppercase tracking-widest text-emerald-200/50">
          Botanical Luxury • {data.groom_name} &amp; {data.bride_name}
        </footer>
      </div>
    </div>
  );
}
