"use client";

import Link from "next/link";
import { X, Sparkles, ArrowRight } from "lucide-react";
import { InvitationData, TIERS, getTemplateById } from "@/types/invitation";
import { TemplateRenderer } from "@/components/shared/TemplateRenderer";

interface LivePreviewModalProps {
  open: boolean;
  onClose: () => void;
  data: InvitationData | null;
  showSelectAction?: boolean;
}

export function LivePreviewModal({
  open,
  onClose,
  data,
  showSelectAction = true,
}: LivePreviewModalProps) {
  if (!open || !data) return null;

  const tpl = getTemplateById(data.template_id);
  const tier = TIERS[data.tier];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6">
      <div className="relative flex h-[92vh] w-full max-w-[480px] flex-col overflow-hidden rounded-[32px] bg-stone-900 border border-white/15 shadow-2xl">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-stone-950/90 px-4 py-3 text-white">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-xs font-bold text-amber-300 truncate">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {tpl?.name} — {tier.name}
            </p>
            <p className="text-[11px] text-stone-400">
              Mobil ko‘rinishdagi jonli namuna (Live Preview)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white/10 p-2 text-stone-200 hover:bg-white/20 transition"
            aria-label="Yopish"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Preview Body */}
        <div className="flex-1 overflow-y-auto bg-stone-950">
          <TemplateRenderer data={data} isPreview />
        </div>

        {/* Bottom CTA */}
        {showSelectAction && (
          <div className="border-t border-white/10 bg-stone-950/95 px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-stone-400">Tarif narxi</p>
              <p className="text-sm font-bold text-white">{tier.priceLabel}</p>
            </div>
            <Link
              href={`/create?tier=${data.tier}&template=${data.template_id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-stone-950 hover:bg-amber-300 transition"
            >
              Shu dizaynni tanlash
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
