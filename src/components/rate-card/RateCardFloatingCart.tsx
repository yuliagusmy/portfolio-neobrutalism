"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { type RateCardService } from "@/lib/data";
import { formatRupiah } from "@/lib/utils";
import { ArrowDown, ShoppingBag, X } from "lucide-react";

interface RateCardFloatingCartProps {
  selectedItem: RateCardService | null;
  activeAddonsCount: number;
  grandTotal: number;
  onJumpToSummary: () => void;
  onReset: () => void;
}

export default function RateCardFloatingCart({
  selectedItem,
  activeAddonsCount,
  grandTotal,
  onJumpToSummary,
  onReset,
}: RateCardFloatingCartProps) {
  const [mounted, setMounted] = useState(false);
  const [summaryInView, setSummaryInView] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target =
      document.getElementById("estimator-summary") ??
      document.getElementById("estimator");
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setSummaryInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (!mounted || !selectedItem || summaryInView) return null;

  return createPortal(
    <div
      role="region"
      aria-label="Ringkasan paket terpilih"
      className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] md:bottom-5 inset-x-0 z-[45] flex justify-center pointer-events-none px-2.5 sm:px-4 print:hidden"
    >
      <div className="pointer-events-auto w-full max-w-[375px] md:max-w-[460px] bg-[#fffbeb] border-2.5 sm:border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_#000] px-3 py-2 flex items-center justify-between gap-2.5">
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          Paket terpilih: {selectedItem.name}
          {activeAddonsCount > 0 ? ` dengan ${activeAddonsCount} add-on` : ""}, estimasi total {formatRupiah(grandTotal)}
        </span>
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 bg-[#ffdb58] border-2 border-black rounded-xl flex items-center justify-center shrink-0">
            <ShoppingBag size={18} className="stroke-[2.5] text-black" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-black text-black truncate">
              {selectedItem.name}
              {activeAddonsCount > 0 ? ` (+${activeAddonsCount} Add-on)` : ""}
            </p>
            <p className="font-mono text-base sm:text-lg font-black text-black leading-tight">
              {formatRupiah(grandTotal)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onJumpToSummary}
            className="min-h-[44px] px-3.5 py-2 bg-[#a3e635] hover:bg-[#86efac] text-black font-black text-xs uppercase tracking-wider border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Estimasi</span>
            <ArrowDown size={14} className="stroke-[2.8]" />
          </button>

          <button
            type="button"
            onClick={onReset}
            aria-label="Kosongkan keranjang"
            title="Kosongkan pilihan"
            className="min-w-[40px] min-h-[44px] w-10 h-11 bg-white hover:bg-[#ff6b6b] text-black border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X size={16} className="stroke-[2.8]" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
