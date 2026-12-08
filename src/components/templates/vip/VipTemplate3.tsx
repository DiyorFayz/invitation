"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Film, MapPin } from "lucide-react";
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
 * VIP 3: Cinematic Story — Kino uslubidagi taqdimot
 */
export function VipTemplate3({ data, isPreview = false }: Props) {
  const { dateStr, timeStr, dayName } = formatUzDate(data.wedding_date);
  const images = (data.images || []).slice(0, 8);
  const heroImg = images[0];
  const gallery = images.slice(1);
  const timeline = data.timeline || [];

  return (
    <div className="min-h-screen w-full bg-black flex justify-center sm:py-8 sm:px-4">
      <div className="w-full max-w-[430px] bg-zinc-950 text-zinc-100 sm:rounded-[36px] shadow-2xl border border-zinc-800 overflow-hidden pb-8 space-y-7">
        {/* Cinematic Full-Bleed Poster Hero */}
        <div className="relative min-h-[470px] flex flex-col justify-end p-6 overflow-hidden">
          {heroImg ? (
            <motion.img
              initial={{ scale: 1.12, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              src={heroImg}
              alt={`${data.groom_name} & ${data.bride_name}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-zinc-800" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/55 to-black/30" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="relative z-10 space-y-2 text-center"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-black/50 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-[0.28em] text-amber-400">
              <Film className="h-3 w-3" />
              A Love Story Premiere
            </div>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-white">
              {data.groom_name} <span className="text-amber-400">&amp;</span>{" "}
              {data.bride_name}
            </h1>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-300">
              {dateStr} • {timeStr}
            </p>
          </motion.div>
        </div>

        <div className="px-5 space-y-7">
          <AudioPlayer musicUrl={data.music_url} variant="dark" />

          {/* Synopsis / Invitation Text */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 text-center"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-amber-400 mb-3">
              Ssenariy &amp; Taklif
            </p>
            <p className="text-sm leading-relaxed text-zinc-200 whitespace-pre-line">
              {data.invitation_text}
            </p>
          </motion.div>

          {/* Countdown */}
          <div className="space-y-2">
            <p className="text-center text-[11px] uppercase tracking-[0.26em] text-amber-400">
              Premyeragacha qolgan vaqt
            </p>
            <Countdown targetDate={data.wedding_date} variant="cinema" />
          </div>

          {/* Story Timeline */}
          {timeline.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-center font-serif text-xl font-bold text-amber-400">
                Film Kadrlaridagi Kun Dasturi
              </h3>
              <div className="space-y-3">
                {timeline.map((item, idx) => (
                  <motion.div
                    key={item.id || idx}
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -16 : 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3.5 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4"
                  >
                    <div className="rounded-xl bg-amber-400/15 border border-amber-400/30 px-2.5 py-1.5 text-xs font-bold text-amber-400 shrink-0">
                      {item.time}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="mt-0.5 text-xs text-zinc-400">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Location Card */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/80 p-5 space-y-3.5">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-amber-400 shrink-0" />
              <div>
                <p className="text-[11px] text-zinc-400">Sana</p>
                <p className="text-sm font-semibold">
                  {dateStr} {dayName ? `(${dayName})` : ""}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-amber-400 shrink-0" />
              <div>
                <p className="text-[11px] text-zinc-400">Vaqt</p>
                <p className="text-sm font-semibold">{timeStr}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-amber-400 shrink-0" />
              <div>
                <p className="text-[11px] text-zinc-400">Manzil</p>
                <p className="text-sm font-semibold">{data.restaurant_name}</p>
              </div>
            </div>
            <MapButton
              mapUrl={data.map_url}
              restaurantName={data.restaurant_name}
              className="bg-amber-400 text-zinc-950 font-bold hover:bg-amber-300"
            />
          </div>

          {/* Cinematic Film Strip Gallery */}
          {gallery.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-center font-serif text-xl font-bold text-amber-400">
                Kadrlar Galereyasi
              </h3>
              <div className="space-y-3">
                {gallery.map((img, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="overflow-hidden rounded-2xl border border-zinc-800 aspect-[16/10]"
                  >
                    <img
                      src={img}
                      alt={`Kadr ${i + 2}`}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <RsvpForm slug={data.slug} isPreview={isPreview} variant="cinema" />

          <footer className="pt-2 text-center text-[11px] uppercase tracking-[0.25em] text-zinc-500">
            Directed by Love • {data.groom_name} &amp; {data.bride_name}
          </footer>
        </div>
      </div>
    </div>
  );
}
