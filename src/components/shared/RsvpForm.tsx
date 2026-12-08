"use client";

import { useState } from "react";
import { CheckCircle2, Send, Users } from "lucide-react";

interface RsvpFormProps {
  slug: string;
  isPreview?: boolean;
  variant?: "gold" | "emerald" | "champagne" | "velvet" | "botanical" | "cinema";
}

export function RsvpForm({
  slug,
  isPreview = false,
  variant = "gold",
}: RsvpFormProps) {
  const [guestName, setGuestName] = useState("");
  const [willAttend, setWillAttend] = useState(true);
  const [guestsCount, setGuestsCount] = useState(1);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isLight = variant === "champagne";

  const cardClass = {
    gold: "bg-white/10 border-amber-400/30 text-amber-50",
    emerald: "bg-emerald-950/60 border-amber-300/30 text-emerald-50",
    champagne: "bg-white/85 border-amber-200 text-amber-950",
    velvet: "bg-rose-950/60 border-amber-400/30 text-amber-50",
    botanical: "bg-emerald-950/65 border-emerald-300/30 text-emerald-50",
    cinema: "bg-zinc-900/90 border-amber-400/25 text-zinc-100",
  }[variant];

  const inputClass = isLight
    ? "bg-amber-50/70 border-amber-200 text-amber-950 placeholder:text-amber-800/40"
    : "bg-black/25 border-white/15 text-white placeholder:text-white/40";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (guestName.trim().length < 2) {
      setError("Iltimos, ism va familiyangizni kiriting.");
      return;
    }

    if (isPreview) {
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          guest_name: guestName.trim(),
          will_attend: willAttend,
          guests_count: willAttend ? guestsCount : 1,
          message: message.trim() || null,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Xatolik yuz berdi. Qayta urinib ko‘ring.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Server bilan aloqa uzildi.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className={`rounded-3xl border p-6 text-center backdrop-blur-md ${cardClass}`}>
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
        <h4 className="mt-3 font-serif text-lg font-bold">
          Javobingiz qabul qilindi!
        </h4>
        <p className="mt-1 text-xs opacity-80">
          {willAttend
            ? "To‘yimizda sizni intizorlik bilan kutamiz!"
            : "Xabaringiz uchun rahmat, ezgu tilaklaringiz qadrlidir."}
        </p>
        {isPreview && (
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 text-xs underline opacity-75"
          >
            Preview rejimida qayta sinash
          </button>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-3xl border p-5 backdrop-blur-md space-y-3.5 ${cardClass}`}
    >
      <div className="text-center">
        <h3 className="font-serif text-lg font-semibold">
          Tashrifingizni tasdiqlang (RSVP)
        </h3>
        <p className="mt-0.5 text-xs opacity-75">
          Kelin-kuyov mehmonlar ro‘yxatini shakllantirishi uchun
        </p>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium opacity-85">
          Ism va familiyangiz
        </label>
        <input
          type="text"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          placeholder="Masalan: Jasurbek Alimov"
          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-400/50 ${inputClass}`}
          required
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium opacity-85">
          Ishtirok etasizmi?
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setWillAttend(true)}
            className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
              willAttend
                ? "border-amber-400 bg-amber-400 text-stone-950 shadow"
                : "border-current/20 opacity-75 hover:opacity-100"
            }`}
          >
            Albatta boraman
          </button>
          <button
            type="button"
            onClick={() => setWillAttend(false)}
            className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
              !willAttend
                ? "border-rose-400 bg-rose-500 text-white shadow"
                : "border-current/20 opacity-75 hover:opacity-100"
            }`}
          >
            Uzr, bora olmayman
          </button>
        </div>
      </div>

      {willAttend && (
        <div>
          <label className="mb-1 flex items-center gap-1.5 text-xs font-medium opacity-85">
            <Users className="h-3.5 w-3.5" /> Necha kishi kelasiz?
          </label>
          <select
            value={guestsCount}
            onChange={(e) => setGuestsCount(Number(e.target.value))}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none ${inputClass}`}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n} className="text-stone-900">
                {n} kishi
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="mb-1 block text-xs font-medium opacity-85">
          Tilak va tabriklar (ixtiyoriy)
        </label>
        <textarea
          rows={2}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Baxtli hayot tilayman..."
          className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-400/50 ${inputClass}`}
        />
      </div>

      {error && (
        <p className="rounded-lg bg-rose-500/20 px-3 py-2 text-xs text-rose-200">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 py-3 text-sm font-bold text-stone-950 shadow-md transition hover:bg-amber-300 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Yuborilmoqda..." : "Javobni yuborish"}
      </button>
    </form>
  );
}
