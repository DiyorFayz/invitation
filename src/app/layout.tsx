import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Taklifnoma.uz — Elektron To‘y Taklifnomalari Platformasi",
  description:
    "5 daqiqada hashamatli elektron to‘y taklifnomasini yarating. 9 ta premium shablon, jonli taymer, RSVP va Click/Payme orqali avtomatik faollashtirish.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:wght@400..800&display=swap"
        />
      </head>
      <body className="min-h-full font-sans bg-stone-50 text-stone-900">
        {children}
      </body>
    </html>
  );
}
