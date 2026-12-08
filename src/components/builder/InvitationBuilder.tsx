"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Crown,
  ImagePlus,
  Loader2,
  Music,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  AlertCircle,
  Link2,
} from "lucide-react";
import {
  InvitationData,
  PRESET_MUSIC_TRACKS,
  SAMPLE_IMAGES,
  SAMPLE_TIMELINE,
  TIERS,
  TemplateId,
  TierType,
  TimelineItem,
  getTemplateById,
  getTemplatesByTier,
} from "@/types/invitation";
import { normalizeSlug, validateSlug } from "@/lib/validation";
import {
  optimizeAndUploadImage,
  uploadAudioFile,
} from "@/lib/image-optimizer";
import { TemplateRenderer } from "@/components/shared/TemplateRenderer";

const STEPS = [
  { num: 1, title: "Tarif va Dizayn" },
  { num: 2, title: "Ma’lumotlar" },
  { num: 3, title: "Unikal Ssilka" },
  { num: 4, title: "Live Preview" },
];

function getDefaultLocalDateTime(): string {
  const d = new Date(Date.now() + 21 * 24 * 60 * 60 * 1000);
  d.setHours(18, 0, 0, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function InvitationBuilder() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialTierParam = searchParams.get("tier") as TierType | null;
  const initialTplParam = searchParams.get("template") as TemplateId | null;

  const initialTier: TierType =
    initialTierParam && initialTierParam in TIERS ? initialTierParam : "premium";
  const matchingTpl = initialTplParam ? getTemplateById(initialTplParam) : undefined;
  const initialTemplate: TemplateId =
    matchingTpl && matchingTpl.tier === initialTier
      ? matchingTpl.id
      : getTemplatesByTier(initialTier)[0].id;

  const [step, setStep] = useState(1);
  const [tier, setTier] = useState<TierType>(initialTier);
  const [templateId, setTemplateId] = useState<TemplateId>(initialTemplate);

  const [groomName, setGroomName] = useState("");
  const [brideName, setBrideName] = useState("");
  const [weddingDateLocal, setWeddingDateLocal] = useState(
    getDefaultLocalDateTime
  );
  const [restaurantName, setRestaurantName] = useState("");
  const [mapUrl, setMapUrl] = useState("");
  const [invitationText, setInvitationText] = useState(
    "Aziz va qadrli mehmonimiz! Hayotimizning eng baxtli va unutilmas kunida Sizni nikoh to‘yimizning faxriy mehmoni bo‘lishga samimiy taklif etamiz!"
  );

  const [images, setImages] = useState<string[]>([]);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  const [musicUrl, setMusicUrl] = useState<string>(PRESET_MUSIC_TRACKS[0].url);
  const [uploadingAudio, setUploadingAudio] = useState(false);

  const [timeline, setTimeline] = useState<TimelineItem[]>(SAMPLE_TIMELINE);

  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [slugCheckResult, setSlugCheckResult] = useState<{
    checkedSlug: string;
    status: "available" | "taken" | "idle";
    error: string | null;
  }>({ checkedSlug: "", status: "idle", error: null });

  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const tierConfig = TIERS[tier];
  const tierTemplates = useMemo(() => getTemplatesByTier(tier), [tier]);

  const normalizedSlug = normalizeSlug(slug);
  const localSlugCheck = useMemo(
    () => (slug ? validateSlug(normalizedSlug) : { valid: true }),
    [slug, normalizedSlug]
  );

  const slugStatus: "idle" | "checking" | "available" | "taken" | "invalid" =
    !slug
      ? "idle"
      : !localSlugCheck.valid
      ? "invalid"
      : slugCheckResult.checkedSlug === normalizedSlug
      ? slugCheckResult.status
      : "checking";

  const slugError = !slug
    ? null
    : !localSlugCheck.valid
    ? localSlugCheck.error || "Noto‘g‘ri havola"
    : slugCheckResult.checkedSlug === normalizedSlug
    ? slugCheckResult.error
    : null;

  // Real-time debounced slug availability check
  useEffect(() => {
    if (!slug || !localSlugCheck.valid) return;

    const targetSlug = normalizedSlug;
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/invitations?checkSlug=${encodeURIComponent(targetSlug)}`
        );
        const json = await res.json();
        if (!active) return;
        if (json.available) {
          setSlugCheckResult({
            checkedSlug: targetSlug,
            status: "available",
            error: null,
          });
        } else {
          setSlugCheckResult({
            checkedSlug: targetSlug,
            status: "taken",
            error: json.error || "Bu ssilka allaqachon band qilingan.",
          });
        }
      } catch {
        if (active) {
          setSlugCheckResult({
            checkedSlug: targetSlug,
            status: "idle",
            error: null,
          });
        }
      }
    }, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [slug, normalizedSlug, localSlugCheck.valid]);

  const handleGroomNameChange = (value: string) => {
    setGroomName(value);
    if (!slugTouched && value.trim() && brideName.trim()) {
      const suggested = normalizeSlug(`${value}-${brideName}`);
      if (suggested.length >= 3) setSlug(suggested);
    }
  };

  const handleBrideNameChange = (value: string) => {
    setBrideName(value);
    if (!slugTouched && groomName.trim() && value.trim()) {
      const suggested = normalizeSlug(`${groomName}-${value}`);
      if (suggested.length >= 3) setSlug(suggested);
    }
  };

  const handleSelectTier = (newTier: TierType) => {
    setTier(newTier);
    const tpls = getTemplatesByTier(newTier);
    if (!tpls.some((t) => t.id === templateId)) {
      setTemplateId(tpls[0].id);
    }
    const maxImgs = TIERS[newTier].maxImages;
    if (images.length > maxImgs) {
      setImages((prev) => prev.slice(0, maxImgs));
    }
  };

  const handleImageFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setFormError(null);

    const remaining = tierConfig.maxImages - images.length;
    if (remaining <= 0) {
      setFormError(
        `${tierConfig.name} tarifida maksimum ${tierConfig.maxImages} ta rasm yuklash mumkin.`
      );
      return;
    }

    const toProcess = files.slice(0, remaining);
    setUploadingImg(true);
    setUploadStatus("Rasmlar .webp formatiga siqilmoqda...");

    try {
      const uploadedUrls: string[] = [];
      for (const file of toProcess) {
        const res = await optimizeAndUploadImage(file);
        uploadedUrls.push(res.url);
        setUploadStatus(
          `Siqildi va yuklandi (${res.sizeKb} KB, .webp)`
        );
      }
      setImages((prev) => [...prev, ...uploadedUrls].slice(0, tierConfig.maxImages));
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Rasm yuklashda xatolik yuz berdi."
      );
    } finally {
      setUploadingImg(false);
      e.target.value = "";
    }
  };

  const handleAudioUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormError(null);
    setUploadingAudio(true);
    try {
      const url = await uploadAudioFile(file);
      setMusicUrl(url);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Audio yuklashda xatolik."
      );
    } finally {
      setUploadingAudio(false);
      e.target.value = "";
    }
  };

  const addTimelineRow = () => {
    setTimeline((prev) => [
      ...prev,
      {
        id: `tl-${Date.now()}`,
        time: "20:00",
        title: "",
        description: "",
      },
    ]);
  };

  const updateTimelineRow = (
    idx: number,
    field: keyof TimelineItem,
    value: string
  ) => {
    setTimeline((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
    );
  };

  const removeTimelineRow = (idx: number) => {
    setTimeline((prev) => prev.filter((_, i) => i !== idx));
  };

  const validateStep2 = (): boolean => {
    setFormError(null);
    if (groomName.trim().length < 2 || brideName.trim().length < 2) {
      setFormError("Iltimos, kelin va kuyov ismlarini kiriting.");
      return false;
    }
    if (!weddingDateLocal || Number.isNaN(new Date(weddingDateLocal).getTime())) {
      setFormError("To‘y sanasi va vaqtini to‘g‘ri belgilang.");
      return false;
    }
    if (restaurantName.trim().length < 2) {
      setFormError("To‘yxona yoki manzil nomini kiriting.");
      return false;
    }
    if (invitationText.trim().length < 10) {
      setFormError("Taklif matni kamida 10 ta belgidan iborat bo‘lsin.");
      return false;
    }
    if (mapUrl.trim() && !/^https?:\/\//i.test(mapUrl.trim())) {
      setFormError("Xarita havolasi http:// yoki https:// bilan boshlanishi kerak.");
      return false;
    }
    return true;
  };

  const validateStep3 = (): boolean => {
    setFormError(null);
    const normalized = normalizeSlug(slug);
    const check = validateSlug(normalized);
    if (!check.valid) {
      setFormError(check.error || "Havolani to‘g‘ri kiriting.");
      return false;
    }
    if (slugStatus === "taken") {
      setFormError("Bu ssilka band. Iltimos, boshqa unikal nom tanlang.");
      return false;
    }
    if (slugStatus === "checking") {
      setFormError("Ssilka tekshirilmoqda, bir soniya kuting...");
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    if (step === 2 && !validateStep2()) return;
    if (step === 3 && !validateStep3()) return;
    setFormError(null);
    setStep((s) => Math.min(4, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const previewInvitation: InvitationData = useMemo(
    () => ({
      slug: normalizeSlug(slug) || "sardor-malika",
      tier,
      template_id: templateId,
      price: tierConfig.price,
      is_paid: true,
      groom_name: groomName.trim() || "Sardorbek",
      bride_name: brideName.trim() || "Malikaxon",
      wedding_date: weddingDateLocal
        ? new Date(weddingDateLocal).toISOString()
        : new Date().toISOString(),
      restaurant_name: restaurantName.trim() || "Versal Grand Hall, Toshkent",
      map_url:
        mapUrl.trim() ||
        `https://maps.google.com/?q=${encodeURIComponent(
          restaurantName.trim() || "Tashkent"
        )}`,
      invitation_text: invitationText.trim(),
      images: images.length > 0 ? images : SAMPLE_IMAGES.slice(0, tierConfig.maxImages),
      music_url: tierConfig.hasMusic ? musicUrl || null : null,
      timeline: tierConfig.hasTimeline
        ? timeline.filter((t) => t.time.trim() && t.title.trim())
        : null,
    }),
    [
      slug,
      tier,
      templateId,
      tierConfig,
      groomName,
      brideName,
      weddingDateLocal,
      restaurantName,
      mapUrl,
      invitationText,
      images,
      musicUrl,
      timeline,
    ]
  );

  const handleCreateAndCheckout = async () => {
    if (!validateStep2() || !validateStep3()) return;
    setSubmitting(true);
    setFormError(null);

    try {
      const payload = {
        slug: normalizeSlug(slug),
        tier,
        template_id: templateId,
        groom_name: groomName.trim(),
        bride_name: brideName.trim(),
        wedding_date: new Date(weddingDateLocal).toISOString(),
        restaurant_name: restaurantName.trim(),
        map_url:
          mapUrl.trim() ||
          `https://maps.google.com/?q=${encodeURIComponent(restaurantName.trim())}`,
        invitation_text: invitationText.trim(),
        images: images.slice(0, tierConfig.maxImages),
        music_url: tierConfig.hasMusic ? musicUrl || null : null,
        timeline: tierConfig.hasTimeline
          ? timeline.filter((t) => t.time.trim() && t.title.trim())
          : null,
      };

      const res = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) {
        setFormError(json.error || "Saqlashda xatolik yuz berdi.");
        setSubmitting(false);
        return;
      }

      try {
        sessionStorage.setItem(
          `manage_token_${json.invitation.slug}`,
          json.manage_token
        );
      } catch {
        // ignore storage restrictions
      }

      router.push(
        `/checkout?slug=${encodeURIComponent(
          json.invitation.slug
        )}&token=${encodeURIComponent(json.manage_token)}`
      );
    } catch {
      setFormError("Serverga ulanishda xatolik yuz berdi.");
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 pb-16">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-stone-700 hover:text-stone-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Bosh sahifa
          </Link>
          <span className="font-serif text-base sm:text-lg font-bold">
            Taklifnoma Konstruktori
          </span>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
            {tierConfig.priceLabel}
          </span>
        </div>

        {/* Stepper */}
        <div className="mx-auto max-w-5xl px-4 pb-3">
          <div className="grid grid-cols-4 gap-2">
            {STEPS.map((s) => {
              const active = step === s.num;
              const done = step > s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => {
                    if (s.num < step) setStep(s.num);
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-xs font-semibold transition border ${
                    active
                      ? "bg-stone-900 text-white border-stone-900 shadow-sm"
                      : done
                      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                      : "bg-stone-50 text-stone-400 border-stone-200"
                  }`}
                >
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold bg-current/10">
                    {done ? <Check className="h-3 w-3" /> : s.num}
                  </span>
                  <span className="hidden sm:inline truncate">{s.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-8">
        {/* STEP 1: TIER & TEMPLATE */}
        {step === 1 && (
          <div className="space-y-8">
            <div className="space-y-3">
              <h1 className="font-serif text-2xl sm:text-3xl font-bold">
                1-qadam: Tarif va dizaynni tanlang
              </h1>
              <p className="text-sm text-stone-500">
                Tanlangan tarifga qarab keyingi bosqichda kerakli funksiyalar avtomatik ochiladi.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {(["standard", "premium", "vip"] as TierType[]).map((key) => {
                  const t = TIERS[key];
                  const selected = tier === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectTier(key)}
                      className={`text-left rounded-3xl border-2 p-5 transition ${
                        selected
                          ? "border-stone-900 bg-white shadow-lg ring-4 ring-amber-400/20"
                          : "border-stone-200 bg-white/70 hover:border-stone-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-xl font-bold flex items-center gap-1.5">
                          {key === "vip" && (
                            <Crown className="h-4 w-4 text-amber-600" />
                          )}
                          {t.name}
                        </span>
                        <span
                          className={`h-5 w-5 rounded-full border flex items-center justify-center ${
                            selected
                              ? "bg-stone-900 border-stone-900 text-white"
                              : "border-stone-300"
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" />}
                        </span>
                      </div>
                      <p className="mt-1 text-lg font-extrabold text-amber-700">
                        {t.priceLabel}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-xs text-stone-600">
                        {t.features.slice(0, 4).map((f) => (
                          <li key={f} className="flex items-start gap-1.5">
                            <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-xl font-bold">
                “{tierConfig.name}” uchun shablonni tanlang (3 ta)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {tierTemplates.map((tpl) => {
                  const active = templateId === tpl.id;
                  const dark =
                    tpl.id === "prm_1" ||
                    tpl.id === "prm_2" ||
                    tpl.tier === "vip";
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setTemplateId(tpl.id)}
                      className={`text-left rounded-3xl overflow-hidden border-2 transition ${
                        active
                          ? "border-stone-900 shadow-xl ring-4 ring-amber-400/25"
                          : "border-stone-200 bg-white hover:border-stone-300"
                      }`}
                    >
                      <div
                        className={`h-36 bg-gradient-to-br ${tpl.previewGradient} p-4 flex flex-col justify-between`}
                      >
                        <div className="flex justify-between items-center">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              dark
                                ? "bg-white/15 text-amber-200"
                                : "bg-white/80 text-stone-800"
                            }`}
                          >
                            {tpl.badge}
                          </span>
                          {active && (
                            <span className="h-6 w-6 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center shadow">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </div>
                        <div className={dark ? "text-white" : "text-stone-900"}>
                          <p className="font-serif text-lg font-bold">
                            {tpl.name}
                          </p>
                          <p className="text-[11px] opacity-80">{tpl.subtitle}</p>
                        </div>
                      </div>
                      <div className="p-4 bg-white">
                        <p className="text-xs text-stone-600">{tpl.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-2 rounded-2xl bg-stone-900 px-7 py-3.5 text-sm font-bold text-white hover:bg-stone-800 transition shadow"
              >
                Keyingi qadam: Ma’lumotlar
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: DYNAMIC FORM */}
        {step === 2 && (
          <div className="mx-auto max-w-2xl space-y-6">
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold">
                2-qadam: To‘y ma’lumotlarini kiriting
              </h1>
              <p className="mt-1 text-sm text-stone-500">
                Tanlangan tarif: <strong>{tierConfig.name}</strong> (maksimum{" "}
                {tierConfig.maxImages} ta rasm
                {tierConfig.hasMusic ? ", musiqa, RSVP" : ""}
                {tierConfig.hasTimeline ? ", Tadbir jadvali" : ""})
              </p>
            </div>

            <div className="rounded-3xl border border-stone-200 bg-white p-6 space-y-5 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    Kuyov ismi *
                  </label>
                  <input
                    type="text"
                    value={groomName}
                    onChange={(e) => handleGroomNameChange(e.target.value)}
                    placeholder="Masalan: Sardorbek"
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-stone-900"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    Kelin ismi *
                  </label>
                  <input
                    type="text"
                    value={brideName}
                    onChange={(e) => handleBrideNameChange(e.target.value)}
                    placeholder="Masalan: Malikaxon"
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-stone-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    To‘y sanasi va vaqti *
                  </label>
                  <input
                    type="datetime-local"
                    value={weddingDateLocal}
                    onChange={(e) => setWeddingDateLocal(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-stone-900"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    To‘yxona nomi va shahar *
                  </label>
                  <input
                    type="text"
                    value={restaurantName}
                    onChange={(e) => setRestaurantName(e.target.value)}
                    placeholder="Masalan: Versal Grand Hall, Toshkent"
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-stone-900"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-stone-700">
                  Xarita havolasi (Google Maps / Yandex Maps)
                </label>
                <input
                  type="url"
                  value={mapUrl}
                  onChange={(e) => setMapUrl(e.target.value)}
                  placeholder="https://maps.google.com/?q=41.311081,69.240562"
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-stone-900"
                />
                <p className="mt-1 text-[11px] text-stone-400">
                  Bo‘sh qoldirilsa, to‘yxona nomi bo‘yicha Google Maps qidiruv havolasi avtomatik qo‘yiladi.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-stone-700">
                  Taklif matni *
                </label>
                <textarea
                  rows={3}
                  value={invitationText}
                  onChange={(e) => setInvitationText(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-stone-900"
                />
              </div>

              {/* Image Upload (Dynamic limit by tier) */}
              <div className="space-y-3 border-t border-stone-100 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="block text-xs font-bold text-stone-700">
                      Rasmlar ({images.length}/{tierConfig.maxImages})
                    </label>
                    <p className="text-[11px] text-stone-500">
                      Brauzerda avtomatik max 500 KB (.webp) hajmgacha siqiladi.
                    </p>
                  </div>

                  {images.length < tierConfig.maxImages && (
                    <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-stone-800 transition">
                      {uploadingImg ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <ImagePlus className="h-3.5 w-3.5" />
                      )}
                      Rasm yuklash
                      <input
                        type="file"
                        accept="image/*"
                        multiple={tierConfig.maxImages > 1}
                        onChange={handleImageFiles}
                        className="hidden"
                        disabled={uploadingImg}
                      />
                    </label>
                  )}
                </div>

                {uploadStatus && (
                  <p className="text-xs text-emerald-700 font-medium">
                    {uploadStatus}
                  </p>
                )}

                {images.length > 0 ? (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                    {images.map((img, i) => (
                      <div
                        key={i}
                        className="group relative aspect-square overflow-hidden rounded-xl border border-stone-200"
                      >
                        <img
                          src={img}
                          alt={`Yuklangan ${i + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setImages((prev) => prev.filter((_, idx) => idx !== i))
                          }
                          className="absolute top-1.5 right-1.5 rounded-full bg-black/70 p-1 text-white opacity-90 hover:bg-rose-600"
                          title="O‘chirish"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-4 text-center text-xs text-stone-500">
                    Hali rasm yuklanmadi. Yuklamasangiz, previewda namunaviy rasm ko‘rinadi.
                  </div>
                )}
              </div>

              {/* Music (Premium & VIP only) */}
              {tierConfig.hasMusic && (
                <div className="space-y-3 border-t border-stone-100 pt-4">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700">
                      <Music className="h-4 w-4 text-amber-600" />
                      Fon musiqasi (Premium / VIP)
                    </label>
                    <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-[11px] font-semibold hover:bg-stone-50">
                      {uploadingAudio ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Upload className="h-3 w-3" />
                      )}
                      MP3 yuklash
                      <input
                        type="file"
                        accept="audio/*"
                        onChange={handleAudioUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <select
                    value={
                      PRESET_MUSIC_TRACKS.some((t) => t.url === musicUrl)
                        ? musicUrl
                        : "custom"
                    }
                    onChange={(e) => {
                      if (e.target.value !== "custom") {
                        setMusicUrl(e.target.value);
                      }
                    }}
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm outline-none"
                  >
                    {PRESET_MUSIC_TRACKS.map((track) => (
                      <option key={track.id} value={track.url}>
                        {track.label}
                      </option>
                    ))}
                    <option value="">Musiqasiz</option>
                    {!PRESET_MUSIC_TRACKS.some((t) => t.url === musicUrl) &&
                      musicUrl && <option value="custom">Yuklangan shaxsiy audio</option>}
                  </select>
                </div>
              )}

              {/* Timeline (VIP only) */}
              {tierConfig.hasTimeline && (
                <div className="space-y-3 border-t border-stone-100 pt-4">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700">
                      <Clock className="h-4 w-4 text-purple-600" />
                      Tadbir dasturi / Love Story (VIP)
                    </label>
                    <button
                      type="button"
                      onClick={addTimelineRow}
                      className="inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2.5 py-1.5 text-xs font-bold text-stone-800 hover:bg-stone-200"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Band qo‘shish
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {timeline.map((item, idx) => (
                      <div
                        key={item.id || idx}
                        className="grid grid-cols-12 gap-2 rounded-2xl border border-stone-200 bg-stone-50 p-3"
                      >
                        <input
                          type="text"
                          value={item.time}
                          onChange={(e) =>
                            updateTimelineRow(idx, "time", e.target.value)
                          }
                          placeholder="18:00"
                          className="col-span-3 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-bold"
                        />
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) =>
                            updateTimelineRow(idx, "title", e.target.value)
                          }
                          placeholder="Marosim nomi"
                          className="col-span-8 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => removeTimelineRow(idx)}
                          className="col-span-1 flex items-center justify-center text-stone-400 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <input
                          type="text"
                          value={item.description || ""}
                          onChange={(e) =>
                            updateTimelineRow(idx, "description", e.target.value)
                          }
                          placeholder="Qisqa izoh (ixtiyoriy)"
                          className="col-span-12 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formError && (
                <div className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-medium text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {formError}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 rounded-2xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold hover:bg-stone-100"
              >
                <ArrowLeft className="h-4 w-4" />
                Orqaga
              </button>
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-2 rounded-2xl bg-stone-900 px-7 py-3 text-sm font-bold text-white hover:bg-stone-800 shadow"
              >
                Keyingi: Unikal ssilka
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SLUG CHECKER */}
        {step === 3 && (
          <div className="mx-auto max-w-xl space-y-6">
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold">
                3-qadam: Unikal ssilka (havola) tanlang
              </h1>
              <p className="mt-1 text-sm text-stone-500">
                Mehmonlarga yuboriladigan shaxsiy manzilingiz. Real vaqtda tekshiriladi.
              </p>
            </div>

            <div className="rounded-3xl border border-stone-200 bg-white p-6 space-y-4 shadow-sm">
              <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700">
                <Link2 className="h-4 w-4 text-amber-600" />
                Taklifnoma manzili
              </label>

              <div className="flex items-center rounded-2xl border border-stone-300 bg-stone-50 overflow-hidden focus-within:border-stone-900 focus-within:ring-2 focus-within:ring-stone-900/10">
                <span className="px-3.5 py-3 text-xs sm:text-sm font-semibold text-stone-500 border-r border-stone-200 bg-stone-100">
                  taklifnoma.uz/
                </span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(normalizeSlug(e.target.value));
                  }}
                  placeholder="sardor-malika"
                  className="flex-1 bg-transparent px-3.5 py-3 text-sm font-bold text-stone-900 outline-none"
                />
              </div>

              <div className="min-h-[24px]">
                {slugStatus === "checking" && (
                  <p className="flex items-center gap-1.5 text-xs text-stone-500">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Band emasligi tekshirilmoqda...
                  </p>
                )}
                {slugStatus === "available" && (
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Ajoyib! “/{normalizeSlug(slug)}” ssilkasi bo‘sh va foydalanishga tayyor.
                  </p>
                )}
                {(slugStatus === "taken" || slugStatus === "invalid") && slugError && (
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-600">
                    <AlertCircle className="h-4 w-4" />
                    {slugError}
                  </p>
                )}
              </div>

              {formError && (
                <div className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-medium text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {formError}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-2xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold hover:bg-stone-100"
              >
                <ArrowLeft className="h-4 w-4" />
                Orqaga
              </button>
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-2 rounded-2xl bg-stone-900 px-7 py-3 text-sm font-bold text-white hover:bg-stone-800 shadow"
              >
                Keyingi: Live Preview
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: LIVE PREVIEW & CHECKOUT */}
        {step === 4 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-32">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                  <Sparkles className="h-3.5 w-3.5" />
                  4-qadam: Yakuniy tekshiruv
                </span>
                <h1 className="mt-2 font-serif text-2xl sm:text-3xl font-bold">
                  Jonli ko‘rib chiqish (Live Preview)
                </h1>
                <p className="mt-1 text-sm text-stone-500">
                  O‘ng tomonda mehmonlar ko‘radigan haqiqiy mobil ko‘rinish aks etgan.
                  Barcha ma’lumotlarni tekshirib, to‘lovga o‘ting.
                </p>
              </div>

              <div className="rounded-3xl border border-stone-200 bg-white p-5 space-y-3 shadow-sm text-sm">
                <div className="flex justify-between">
                  <span className="text-stone-500">Tarif:</span>
                  <span className="font-bold">{tierConfig.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Dizayn:</span>
                  <span className="font-bold">
                    {getTemplateById(templateId)?.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Ssilka:</span>
                  <span className="font-mono font-bold text-amber-700">
                    /{normalizeSlug(slug)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-stone-100 pt-3">
                  <span className="font-semibold">Jami to‘lov:</span>
                  <span className="text-lg font-extrabold text-stone-950">
                    {tierConfig.priceLabel}
                  </span>
                </div>
              </div>

              {formError && (
                <div className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-medium text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {formError}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-stone-300 bg-white px-5 py-3.5 text-sm font-semibold hover:bg-stone-100"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Tahrirlash
                </button>
                <button
                  type="button"
                  onClick={handleCreateAndCheckout}
                  disabled={submitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-stone-900 px-6 py-3.5 text-sm font-bold text-white hover:bg-stone-800 shadow-lg disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Saqlanmoqda...
                    </>
                  ) : (
                    <>
                      Saqlash va To‘lovga o‘tish
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center">
              <div className="w-full max-w-[440px] rounded-[40px] border-[8px] border-stone-900 bg-stone-950 shadow-2xl overflow-hidden">
                <TemplateRenderer data={previewInvitation} isPreview />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
