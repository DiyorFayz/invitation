"use client";

import { MapPin, ExternalLink } from "lucide-react";

interface MapButtonProps {
  mapUrl: string;
  restaurantName: string;
  className?: string;
}

export function MapButton({
  mapUrl,
  restaurantName,
  className = "",
}: MapButtonProps) {
  const safeUrl =
    mapUrl && /^https?:\/\//i.test(mapUrl)
      ? mapUrl
      : `https://maps.google.com/?q=${encodeURIComponent(restaurantName)}`;

  return (
    <a
      href={safeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition active:scale-[0.99] ${className}`}
    >
      <MapPin className="h-4 w-4 shrink-0" />
      <span>Xaritada ko‘rish (Manzil)</span>
      <ExternalLink className="h-3.5 w-3.5 opacity-75" />
    </a>
  );
}
