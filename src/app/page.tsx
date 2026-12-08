"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Crown,
  Eye,
  Heart,
  Sparkles,
  Zap,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import {
  TEMPLATES,
  TIERS,
  TemplateConfig,
  TierType,
  getSampleInvitation,
} from "@/types/invitation";
import { LivePreviewModal } from "@/components/builder/LivePreviewModal";

export default function HomePage() {
  const [selectedTierFilter, setSelectedTierFilter] = useState<TierType | "all">("all");
  const [previewTemplate, setPreviewTemplate] = useState<TemplateConfig | null>(null);

  const visibleTemplates =
    selectedTierFilter === "all"
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.tier === selectedTierFilter);

  const previewData = previewTemplate
    ? getSampleInvitation(previewTemplate.tier, previewTemplate.id)
    : null;

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#faf8f5]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 text-amber-300">
              <Heart className="h-4 w-4 fill-current" />
            </span>
            <div>
              <span className="font-serif text-lg font-bold tracking-tight">
                Taklifnoma.uz
              </span>
              <span className="hidden sm:inline-block ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                Micro-SaaS
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            <a href="#tariflar" className="hover:text-stone-950 transition">
              Tariflar
            </a>
            <a href="#shablonlar" className="hover:text-stone-950 transition">
              9 ta Dizayn
            </a>
            <a href="#qanday-ishlaydi" className="hover:text-stone-950 transition">
              Qanday ishlaydi?
            </a>
          </nav>

          <Link
            href="/create"
            className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-stone-800 transition shadow-sm"
          >
            Taklifnoma yaratish
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24 px-4">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-80 w-[680px] rounded-full bg-amber-200/35 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-900">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            Dasturchisiz, 5 daqiqada tayyor elektron to‘y taklifnomasi
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-stone-950 leading-[1.1]">
            Baxtli kuningizni{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-500 to-rose-700">
              zamonaviy elektron
            </span>{" "}
            taklifnoma bilan boshlang
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-stone-600 leading-relaxed">
            9 ta eksklyuziv dizayndan birini tanlang, to‘y ma’lumotlarini kiriting,
            Click yoki Payme orqali to‘lov qiling va shu zahoti faollashgan noyob
            havolani mehmonlarga ulashing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/create"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-stone-900 px-7 py-4 text-sm font-bold text-white shadow-lg hover:bg-stone-800 transition"
            >
              Hozir yaratishni boshlash
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#shablonlar"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-stone-300 bg-white px-7 py-4 text-sm font-semibold text-stone-800 hover:bg-stone-100 transition"
            >
              <Eye className="h-4 w-4" />
              9 ta dizaynni ko‘rish
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 text-left">
            <div className="rounded-2xl border border-stone-200 bg-white/80 p-4 flex items-start gap-3">
              <Zap className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold">Avtomatik faollashuv</h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Click/Payme to‘lovidan so‘ng ssilka 1 soniyada ishga tushadi.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white/80 p-4 flex items-start gap-3">
              <Smartphone className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold">Mobile-First &amp; Telegram OG</h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Telegramda ulashilganda chiroyli rasm va sana prevyusi chiqadi.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white/80 p-4 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold">RSVP &amp; Excel nazorati</h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Mehmonlar ro‘yxatini maxfiy panelda kuzating va yuklab oling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers Section */}
      <section id="tariflar" className="py-16 px-4 bg-white border-y border-stone-200/80">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
              Tarif Rejalari
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              O‘zingizga mos paketni tanlang
            </h2>
            <p className="text-sm text-stone-500 max-w-xl mx-auto">
              Bir martalik to‘lov. Hech qanday oylik obuna yoki yashirin to‘lovlar yo‘q.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(["standard", "premium", "vip"] as TierType[]).map((tierKey) => {
              const tier = TIERS[tierKey];
              const isVip = tierKey === "vip";
              const isPremium = tierKey === "premium";

              return (
                <div
                  key={tier.id}
                  className={`relative flex flex-col rounded-3xl p-7 border transition ${
                    isVip
                      ? "bg-stone-950 text-white border-amber-400/50 shadow-2xl"
                      : isPremium
                      ? "bg-amber-50/60 border-amber-300 shadow-lg"
                      : "bg-stone-50 border-stone-200"
                  }`}
                >
                  {tier.badge && (
                    <span
                      className={`absolute -top-3 right-6 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold shadow ${
                        isVip
                          ? "bg-amber-400 text-stone-950"
                          : "bg-stone-900 text-amber-300"
                      }`}
                    >
                      {isVip && <Crown className="h-3 w-3" />}
                      {tier.badge}
                    </span>
                  )}

                  <div>
                    <h3 className="font-serif text-2xl font-bold">{tier.name}</h3>
                    <p
                      className={`mt-1 text-xs ${
                        isVip ? "text-stone-400" : "text-stone-500"
                      }`}
                    >
                      {tier.subtitle}
                    </p>
                  </div>

                  <div className="my-6">
                    <span className="text-3xl font-extrabold tracking-tight">
                      {tier.price.toLocaleString("en-US")}
                    </span>
                    <span
                      className={`ml-1.5 text-sm ${
                        isVip ? "text-amber-300" : "text-stone-500"
                      }`}
                    >
                      so‘m
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            isVip ? "text-amber-400" : "text-emerald-600"
                          }`}
                        />
                        <span className={isVip ? "text-stone-200" : "text-stone-700"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/create?tier=${tier.id}`}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold transition ${
                      isVip
                        ? "bg-amber-400 text-stone-950 hover:bg-amber-300"
                        : "bg-stone-900 text-white hover:bg-stone-800"
                    }`}
                  >
                    {tier.name} bilan boshlash
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9 Templates Gallery Section */}
      <section id="shablonlar" className="py-16 px-4">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
                Dizaynlar Vitrinasi
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold">
                9 ta tayyor shablon — Jonli ko‘rib chiqing
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "Barchasi (9)" },
                  { id: "standard", label: "Standart (3)" },
                  { id: "premium", label: "Premium (3)" },
                  { id: "vip", label: "VIP Luxury (3)" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedTierFilter(tab.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    selectedTierFilter === tab.id
                      ? "bg-stone-900 text-white shadow"
                      : "bg-white border border-stone-200 text-stone-600 hover:bg-stone-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTemplates.map((tpl) => {
              const tier = TIERS[tpl.tier];
              const isDarkCard =
                tpl.id === "prm_1" ||
                tpl.id === "prm_2" ||
                tpl.tier === "vip";

              return (
                <div
                  key={tpl.id}
                  className="group rounded-3xl border border-stone-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
                >
                  {/* Visual Mini Card */}
                  <div
                    className={`relative h-56 bg-gradient-to-br ${tpl.previewGradient} p-6 flex flex-col justify-between`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          isDarkCard
                            ? "bg-white/15 text-amber-200 border border-white/20"
                            : "bg-white/85 text-stone-900 border border-stone-200"
                        }`}
                      >
                        {tpl.badge} • {tier.priceLabel}
                      </span>
                    </div>

                    <div className={isDarkCard ? "text-white" : "text-stone-900"}>
                      <p className="text-[10px] uppercase tracking-[0.26em] opacity-75">
                        Sardorbek &amp; Malikaxon
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-bold">
                        {tpl.name}
                      </h3>
                      <p className="text-xs opacity-80">{tpl.subtitle}</p>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {tpl.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(tpl)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 py-2.5 text-xs font-bold text-stone-800 hover:bg-stone-100 transition"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Live Preview
                      </button>
                      <Link
                        href={`/create?tier=${tpl.tier}&template=${tpl.id}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-stone-900 py-2.5 text-xs font-bold text-white hover:bg-stone-800 transition"
                      >
                        Tanlash
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="qanday-ishlaydi" className="py-16 px-4 bg-stone-900 text-white">
        <div className="mx-auto max-w-5xl space-y-10">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-400">
              Jarayon
            </p>
            <h2 className="font-serif text-3xl font-bold">
              4 oddiy qadamda tayyor taklifnoma
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                title: "Tarif va dizayn",
                desc: "3 ta tarif va 9 ta shablondan o‘zingizga mosini tanlang.",
              },
              {
                step: "02",
                title: "Ma’lumot kiritish",
                desc: "Ism, sana, manzil, rasm va (Premium/VIPda) musiqa va jadval kiriting.",
              },
              {
                step: "03",
                title: "Unikal ssilka",
                desc: "Masalan domain.uz/sardor-malika ko‘rinishida shaxsiy havola tanlang.",
              },
              {
                step: "04",
                title: "To‘lov va faollashtirish",
                desc: "Click yoki Payme orqali to‘lang — taklifnoma darhol ochiladi!",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 space-y-3"
              >
                <span className="inline-block font-serif text-2xl font-bold text-amber-400">
                  {item.step}
                </span>
                <h3 className="text-base font-bold">{item.title}</h3>
                <p className="text-xs text-stone-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200 bg-white py-8 px-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} Taklifnoma.uz — Avtomatlashtirilgan Elektron To‘y Taklifnomalari Platformasi
      </footer>

      <LivePreviewModal
        open={Boolean(previewTemplate)}
        onClose={() => setPreviewTemplate(null)}
        data={previewData}
      />
    </div>
  );
}
