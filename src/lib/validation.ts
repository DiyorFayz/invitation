import {
  TEMPLATES,
  TIERS,
  TemplateId,
  TierType,
  TimelineItem,
} from "@/types/invitation";

const RESERVED_SLUGS = new Set([
  "api",
  "create",
  "checkout",
  "admin",
  "login",
  "register",
  "dashboard",
  "manage",
  "pricing",
  "templates",
  "about",
  "contact",
  "privacy",
  "terms",
  "_next",
  "favicon.ico",
]);

export function normalizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/['"`ʻʼ’]/g, "")
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function validateSlug(slug: string): { valid: boolean; error?: string } {
  if (!slug || slug.length < 3) {
    return {
      valid: false,
      error: "Havola nomi kamida 3 ta belgidan iborat bo‘lishi kerak.",
    };
  }
  if (slug.length > 60) {
    return {
      valid: false,
      error: "Havola nomi 60 ta belgidan oshmasligi kerak.",
    };
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return {
      valid: false,
      error: "Faqat lotin harflari (a-z), raqamlar (0-9) va tire (-) ishlatish mumkin.",
    };
  }
  if (RESERVED_SLUGS.has(slug)) {
    return {
      valid: false,
      error: "Bu nom tizim tomonidan band qilingan. Boshqa nom tanlang.",
    };
  }
  return { valid: true };
}

export interface CreateInvitationPayload {
  slug: string;
  tier: TierType;
  template_id: TemplateId;
  groom_name: string;
  bride_name: string;
  wedding_date: string;
  restaurant_name: string;
  map_url: string;
  invitation_text: string;
  images: string[];
  music_url?: string | null;
  timeline?: TimelineItem[] | null;
}

export function validateCreateInvitationPayload(
  body: unknown
): { valid: true; data: CreateInvitationPayload; price: number } | { valid: false; error: string } {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "Noto‘g‘ri so‘rov ma’lumotlari." };
  }

  const input = body as Record<string, unknown>;

  // 1. Tier tekshiruvi
  const tier = input.tier as TierType;
  if (!tier || !(tier in TIERS)) {
    return { valid: false, error: "Noto‘g‘ri tarif tanlangan." };
  }
  const tierConfig = TIERS[tier];

  // 2. Shablon tanlangan tarifga mosligini qat'iy tekshirish (Backend Validation)
  const templateId = input.template_id as TemplateId;
  const template = TEMPLATES.find((t) => t.id === templateId);
  if (!template) {
    return { valid: false, error: "Bunday dizayn shabloni mavjud emas." };
  }
  if (template.tier !== tier) {
    return {
      valid: false,
      error: `Tanlangan shablon (${template.name}) "${tierConfig.name}" tarifiga mos kelmaydi.`,
    };
  }

  // 3. Slug tekshiruvi
  const slug = normalizeSlug(String(input.slug ?? ""));
  const slugCheck = validateSlug(slug);
  if (!slugCheck.valid) {
    return { valid: false, error: slugCheck.error || "Noto‘g‘ri slug." };
  }

  // 4. Majburiy matn maydonlari
  const groom_name = String(input.groom_name ?? "").trim();
  const bride_name = String(input.bride_name ?? "").trim();
  const restaurant_name = String(input.restaurant_name ?? "").trim();
  const map_url = String(input.map_url ?? "").trim();
  const invitation_text = String(input.invitation_text ?? "").trim();
  const wedding_date = String(input.wedding_date ?? "").trim();

  if (groom_name.length < 2 || bride_name.length < 2) {
    return { valid: false, error: "Kelin va kuyov ismlarini to‘liq kiriting." };
  }
  if (!restaurant_name || restaurant_name.length < 2) {
    return { valid: false, error: "To‘yxona / manzil nomini kiriting." };
  }
  if (!wedding_date || Number.isNaN(new Date(wedding_date).getTime())) {
    return { valid: false, error: "To‘y sanasi va vaqtini to‘g‘ri kiriting." };
  }
  if (!invitation_text || invitation_text.length < 10) {
    return { valid: false, error: "Taklif matni kamida 10 ta belgidan iborat bo‘lishi kerak." };
  }
  if (map_url && !/^https?:\/\//i.test(map_url)) {
    return { valid: false, error: "Xarita havolasi http:// yoki https:// bilan boshlanishi kerak." };
  }

  // 5. Rasmlar sonini tarif cheklovi bo'yicha tekshirish (Bypass oldini olish)
  const rawImages = Array.isArray(input.images) ? input.images : [];
  const images = rawImages
    .filter((u): u is string => typeof u === "string" && u.trim().length > 0)
    .map((u) => u.trim());

  if (images.length > tierConfig.maxImages) {
    return {
      valid: false,
      error: `${tierConfig.name} tarifida maksimum ${tierConfig.maxImages} ta rasm yuklash mumkin.`,
    };
  }

  // 6. Musiqa maydonini tarif bo'yicha tekshirish
  const rawMusic = typeof input.music_url === "string" ? input.music_url.trim() : null;
  if (rawMusic && !tierConfig.hasMusic) {
    return {
      valid: false,
      error: `${tierConfig.name} tarifida fon musiqasi imkoniyati mavjud emas.`,
    };
  }
  const music_url = tierConfig.hasMusic && rawMusic ? rawMusic : null;

  // 7. Timeline maydonini tarif bo'yicha tekshirish (faqat VIP)
  let timeline: TimelineItem[] | null = null;
  if (Array.isArray(input.timeline) && input.timeline.length > 0) {
    if (!tierConfig.hasTimeline) {
      return {
        valid: false,
        error: `Tadbir jadvali (Timeline) faqat VIP tarifda mavjud.`,
      };
    }
    timeline = input.timeline
      .filter(
        (item): item is TimelineItem =>
          Boolean(item) &&
          typeof item === "object" &&
          typeof (item as TimelineItem).time === "string" &&
          typeof (item as TimelineItem).title === "string"
      )
      .slice(0, 12)
      .map((item, idx) => ({
        id: item.id || `tl-${idx + 1}`,
        time: item.time.trim().slice(0, 20),
        title: item.title.trim().slice(0, 120),
        description: item.description ? String(item.description).trim().slice(0, 240) : undefined,
      }))
      .filter((item) => item.time && item.title);
  }

  return {
    valid: true,
    price: tierConfig.price,
    data: {
      slug,
      tier,
      template_id: templateId,
      groom_name: groom_name.slice(0, 80),
      bride_name: bride_name.slice(0, 80),
      wedding_date: new Date(wedding_date).toISOString(),
      restaurant_name: restaurant_name.slice(0, 140),
      map_url: map_url || `https://maps.google.com/?q=${encodeURIComponent(restaurant_name)}`,
      invitation_text: invitation_text.slice(0, 1500),
      images,
      music_url,
      timeline,
    },
  };
}
