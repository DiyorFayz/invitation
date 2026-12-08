# Taklifnoma.uz — Avtomatlashtirilgan Elektron To‘y Taklifnomalari Platformasi (Micro-SaaS)

Foydalanuvchi dasturchi ishtirokisiz tarif va dizaynni tanlashi, to‘y ma’lumotlarini kiritishi, onlayn to‘lov (Click / Payme) qilishi va avtomatik faollashgan shaxsiy havola (`domain.uz/sardor-malika`) orqali mehmonlarga taklifnoma tarqatishini ta’minlovchi veb-platforma.

## Texnologiyalar
- **Next.js (App Router, TypeScript)**
- **Tailwind CSS** & **Framer Motion**
- **Supabase** (PostgreSQL + Storage)
- **Click & Payme Merchant Webhook API**
- **browser-image-compression** (yuklashdan oldin max 500 KB `.webp` ga siqish)
- **xlsx** (VIP tarifda mehmonlar ro‘yxatini Excel yuklab olish)

## Tariflar va 9 ta Shablon
1. **Standart (50,000 so‘m)** — 1 ta rasm, matn, sana/vaqt, xarita:
   - `std_1`: Classic Ivory
   - `std_2`: Floral Pastel
   - `std_3`: Modern Typography
2. **Premium (100,000 so‘m)** — 4 tagacha rasm, Countdown taymer, Audio pleyer, RSVP forma:
   - `prm_1`: Glassmorphism Gold
   - `prm_2`: Royal Emerald
   - `prm_3`: Soft Champagne
3. **VIP Luxury (120,000 so‘m)** — 8 tagacha rasm, Love Story / Tadbir jadvali (Timeline), Framer Motion animatsiyalari, Excel (`.xlsx`) eksport:
   - `vip_1`: Imperial Velvet
   - `vip_2`: Botanical Luxury
   - `vip_3`: Cinematic Story

## Ishga tushirish

1. Paketlarni o‘rnatish:
   ```bash
   npm install
   ```

2. `.env.example` faylidan nusxa olib `.env.local` yarating va Supabase, Click, Payme kalitlarini kiriting.

3. `supabase/schema.sql` faylidagi SQL kodni Supabase SQL Editor orqali ishga tushiring (`invitations`, `rsvps`, `payment_transactions` jadvallari va `invitation-media` Storage bucketi yaratiladi).

4. Ishlab chiqish serverini yoqish:
   ```bash
   npm run dev
   ```

## Webhook Manzilari
- **Click Prepare/Complete URL**: `https://your-domain.uz/api/webhooks/click`
- **Payme JSON-RPC Endpoint**: `https://your-domain.uz/api/webhooks/payme`
