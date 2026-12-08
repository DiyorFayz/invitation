export type TierType = "standard" | "premium" | "vip";

export type StandardTemplateId = "std_1" | "std_2" | "std_3";
export type PremiumTemplateId = "prm_1" | "prm_2" | "prm_3";
export type VipTemplateId = "vip_1" | "vip_2" | "vip_3";
export type TemplateId = StandardTemplateId | PremiumTemplateId | VipTemplateId;

export interface TimelineItem {
  id: string;
  time: string;
  title: string;
  description?: string;
}

export interface InvitationData {
  id?: string;
  slug: string;
  manage_token?: string;
  tier: TierType;
  template_id: TemplateId;
  price: number;
  is_paid: boolean;
  groom_name: string;
  bride_name: string;
  wedding_date: string; // ISO string
  restaurant_name: string;
  map_url: string;
  invitation_text: string;
  images: string[];
  music_url?: string | null;
  timeline?: TimelineItem[] | null;
  created_at?: string;
}

export interface RsvpEntry {
  id: string;
  invitation_id: string;
  guest_name: string;
  will_attend: boolean;
  guests_count: number;
  message?: string | null;
  created_at: string;
}

export interface TierConfig {
  id: TierType;
  name: string;
  subtitle: string;
  price: number;
  priceLabel: string;
  maxImages: number;
  hasCountdown: boolean;
  hasMusic: boolean;
  hasRsvp: boolean;
  hasTimeline: boolean;
  hasExcelExport: boolean;
  badge?: string;
  features: string[];
  accentColor: string;
}

export interface TemplateConfig {
  id: TemplateId;
  tier: TierType;
  name: string;
  subtitle: string;
  description: string;
  previewGradient: string;
  accentHex: string;
  badge: string;
}

export const TIERS: Record<TierType, TierConfig> = {
  standard: {
    id: "standard",
    name: "Standart (Basic)",
    subtitle: "Sokin va nafis asosiy taklifnoma",
    price: 50000,
    priceLabel: "50,000 so‘m",
    maxImages: 1,
    hasCountdown: false,
    hasMusic: false,
    hasRsvp: false,
    hasTimeline: false,
    hasExcelExport: false,
    features: [
      "Kelin-kuyov ismi, sana va vaqt",
      "Manzil (Google / Yandex Maps havolasi)",
      "Asosiy taklif matni",
      "1 dona rasm yuklash",
      "3 ta klassik va zamonaviy shablon",
    ],
    accentColor: "#78716c",
  },
  premium: {
    id: "premium",
    name: "Premium",
    subtitle: "Interaktiv va musiqali zamonaviy taklifnoma",
    price: 100000,
    priceLabel: "100,000 so‘m",
    maxImages: 4,
    hasCountdown: true,
    hasMusic: true,
    hasRsvp: true,
    hasTimeline: false,
    hasExcelExport: false,
    badge: "Eng ommabop",
    features: [
      "Standart tarifdagi barcha imkoniyatlar",
      "Jonli teskari sanoq taymeri (Countdown)",
      "Fon musiqasi (Audio pleyer)",
      "4 tagacha rasm galereyasi",
      "Mehmonlar tasdig‘i (RSVP forma)",
    ],
    accentColor: "#b45309",
  },
  vip: {
    id: "vip",
    name: "VIP (Luxury)",
    subtitle: "Hashamatli animatsiyalar va to‘liq boshqaruv",
    price: 120000,
    priceLabel: "120,000 so‘m",
    maxImages: 8,
    hasCountdown: true,
    hasMusic: true,
    hasRsvp: true,
    hasTimeline: true,
    hasExcelExport: true,
    badge: "Maksimal imkoniyat",
    features: [
      "Premium tarifdagi barcha imkoniyatlar",
      "Love Story / Tadbir dasturi (Timeline)",
      "Kengaytirilgan galereya (8 tagacha rasm)",
      "Interaktiv animatsiyalar (Framer Motion)",
      "Mehmonlar ro‘yxatini Excel (.xlsx) yuklab olish",
    ],
    accentColor: "#6d28d9",
  },
};

export const TEMPLATES: TemplateConfig[] = [
  // Standard
  {
    id: "std_1",
    tier: "standard",
    name: "Classic Ivory",
    subtitle: "Sokin minimalizm",
    description: "Fil suyagi ranglari, nozik ramkalar va klassik serif shriftlar uyg‘unligi.",
    previewGradient: "from-[#faf7f2] via-[#f3ece1] to-[#e6dccb]",
    accentHex: "#8c6d46",
    badge: "Standart",
  },
  {
    id: "std_2",
    tier: "standard",
    name: "Floral Pastel",
    subtitle: "Nafis gul bezaklari",
    description: "Mayin pushti va tabiiy gul naqshlari bilan bezatilgan romantik uslub.",
    previewGradient: "from-[#fff5f6] via-[#fce7ec] to-[#f8d7e0]",
    accentHex: "#be4b6b",
    badge: "Standart",
  },
  {
    id: "std_3",
    tier: "standard",
    name: "Modern Typography",
    subtitle: "Zamonaviy shriftlar",
    description: "Kuchli tipografika va kontrastli chiziqlar asosidagi zamonaviy minimalizm.",
    previewGradient: "from-[#f8fafc] via-[#e2e8f0] to-[#cbd5e1]",
    accentHex: "#0f172a",
    badge: "Standart",
  },
  // Premium
  {
    id: "prm_1",
    tier: "premium",
    name: "Glassmorphism Gold",
    subtitle: "Shaffof oyna va oltin ranglar",
    description: "Qora-oltin fonda shaffof oyna effektlari, taymer, musiqa va RSVP.",
    previewGradient: "from-[#1a1612] via-[#2c2216] to-[#42321d]",
    accentHex: "#d4af37",
    badge: "Premium",
  },
  {
    id: "prm_2",
    tier: "premium",
    name: "Royal Emerald",
    subtitle: "To‘q yashil va zarhal uslub",
    description: "Qirollik zumrad yashili va tillarang milliy-zamonaviy hoshiyalar.",
    previewGradient: "from-[#06281e] via-[#0c3f30] to-[#115e46]",
    accentHex: "#eab308",
    badge: "Premium",
  },
  {
    id: "prm_3",
    tier: "premium",
    name: "Soft Champagne",
    subtitle: "Issiq shampan ranglari",
    description: "Iliq shampan va marvarid tusli mayin, yorug‘ va nafis kompozitsiya.",
    previewGradient: "from-[#fdf8f3] via-[#f5e8d8] to-[#ebd4ba]",
    accentHex: "#a16207",
    badge: "Premium",
  },
  // VIP
  {
    id: "vip_1",
    tier: "vip",
    name: "Imperial Velvet",
    subtitle: "Animatsiyali premium dizayn",
    description: "Baxmal bordo va oltin hashamati, kino darajasidagi animatsiya va Timeline.",
    previewGradient: "from-[#250911] via-[#450f1e] to-[#6b1830]",
    accentHex: "#f59e0b",
    badge: "VIP Luxury",
  },
  {
    id: "vip_2",
    tier: "vip",
    name: "Botanical Luxury",
    subtitle: "3D effektli tabiat uslubi",
    description: "Chuqurlik effektli botanika barglari, harakatlanuvchi qatlamlar va galereya.",
    previewGradient: "from-[#0d2219] via-[#173a2a] to-[#23533d]",
    accentHex: "#a7f3d0",
    badge: "VIP Luxury",
  },
  {
    id: "vip_3",
    tier: "vip",
    name: "Cinematic Story",
    subtitle: "Kino uslubidagi taqdimot",
    description: "Kadrlar ketma-ketligi, Love Story xronologiyasi va qorong‘i kinoteatr estetikasi.",
    previewGradient: "from-[#09090b] via-[#18181b] to-[#27272a]",
    accentHex: "#fbbf24",
    badge: "VIP Luxury",
  },
];

export const PRESET_MUSIC_TRACKS = [
  {
    id: "romantic-piano",
    label: "Romantik Piano (Sokin kuy)",
    url: "https://cdn.pixabay.com/download/audio/2022/02/22/audio_d1718ab41b.mp3",
  },
  {
    id: "orchestra-waltz",
    label: "Klassik Vals (Tantanali)",
    url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3",
  },
  {
    id: "eastern-melody",
    label: "Sharqona Mayin Ohang",
    url: "https://cdn.pixabay.com/download/audio/2023/04/18/audio_55f7e9f9d1.mp3",
  },
];

export const SAMPLE_IMAGES = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
];

export const SAMPLE_TIMELINE: TimelineItem[] = [
  {
    id: "t1",
    time: "18:00",
    title: "Mehmonlarni kutib olish",
    description: "Foye qismida fotosessiya va iliq salomlashuv",
  },
  {
    id: "t2",
    time: "19:00",
    title: "Kelin-kuyovning tantanali kirib kelishi",
    description: "Karnay-surnay sadolari ostida asosiy zalga tashrif",
  },
  {
    id: "t3",
    time: "20:00",
    title: "Tabriklar va ilk vals",
    description: "Ota-onalar duosi va kelin-kuyovning ilk raqsi",
  },
  {
    id: "t4",
    time: "21:30",
    title: "Shirinlik va yakuniy kuy-qo‘shiqlar",
    description: "To‘y tortini kesish marosimi va bayramona raqslar",
  },
];

export function getSampleInvitation(
  tier: TierType = "vip",
  templateId: TemplateId = "vip_1"
): InvitationData {
  const tierCfg = TIERS[tier];
  return {
    slug: "sardor-malika",
    tier,
    template_id: templateId,
    price: tierCfg.price,
    is_paid: true,
    groom_name: "Sardorbek",
    bride_name: "Malikaxon",
    wedding_date: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString(),
    restaurant_name: "Versal Grand Hall, Toshkent",
    map_url: "https://maps.google.com/?q=41.311081,69.240562",
    invitation_text:
      "Aziz va qadrli mehmonimiz! Hayotimizning eng baxtli va unutilmas kunida Sizni qalblarimizni birlashtiruvchi nikoh to‘yimizning faxriy mehmoni bo‘lishga samimiy taklif etamiz!",
    images: SAMPLE_IMAGES.slice(0, tierCfg.maxImages),
    music_url: tierCfg.hasMusic ? PRESET_MUSIC_TRACKS[0].url : null,
    timeline: tierCfg.hasTimeline ? SAMPLE_TIMELINE : null,
  };
}

export function getTemplatesByTier(tier: TierType): TemplateConfig[] {
  return TEMPLATES.filter((t) => t.tier === tier);
}

export function getTemplateById(id: string): TemplateConfig | undefined {
  return TEMPLATES.find((t) => t.id === id);
}

export function formatUzDate(isoDate: string): {
  dateStr: string;
  timeStr: string;
  dayName: string;
} {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) {
    return { dateStr: "Tez kunda", timeStr: "18:00", dayName: "" };
  }
  const months = [
    "Yanvar",
    "Fevral",
    "Mart",
    "Aprel",
    "May",
    "Iyun",
    "Iyul",
    "Avgust",
    "Sentabr",
    "Oktabr",
    "Noyabr",
    "Dekabr",
  ];
  const days = [
    "Yakshanba",
    "Dushanba",
    "Seshanba",
    "Chorshanba",
    "Payshanba",
    "Juma",
    "Shanba",
  ];
  const day = d.getDate();
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, "0");
  const mins = String(d.getMinutes()).padStart(2, "0");
  return {
    dateStr: `${day}-${month}, ${year}-yil`,
    timeStr: `${hours}:${mins}`,
    dayName: days[d.getDay()],
  };
}
