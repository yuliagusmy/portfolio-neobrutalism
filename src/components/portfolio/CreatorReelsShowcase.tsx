"use client";

import Link from "next/link";
import { creatorHighlights } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ArrowRight, ExternalLink } from "lucide-react";

export default function CreatorReelsShowcase() {
  return (
    <div className="mb-16">
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <span className="inline-block px-3 py-1 bg-[#a3e635] text-black border-2 border-black rounded-lg font-mono font-black text-[11px] sm:text-xs uppercase tracking-wider shadow-[2px_2px_0px_0px_#000] mb-2">
            Bukti Konten &amp; KOL Makassar
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
            Sorotan Reels &amp; Kolaborasi Brand
          </h3>
        </div>

        <Link
          href="/rate-card"
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#ffdb58] hover:bg-[#ffc72c] text-black font-black text-xs sm:text-sm uppercase tracking-wider border-2 border-black rounded-xl shadow-[2.5px_2.5px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all w-fit"
        >
          <span>Lihat Rate Card</span>
          <ArrowRight size={15} className="stroke-[2.5]" />
        </Link>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {creatorHighlights.map((item, idx) => (
          <ScrollReveal
            key={item.title}
            delay={Math.min(idx * 50, 180)}
            className="h-full"
          >
            <div className="h-full bg-white border-2 sm:border-3 border-black rounded-2xl p-4 sm:p-5 shadow-[3px_3px_0px_0px_#000] sm:shadow-[4px_4px_0px_0px_#000] flex flex-col justify-between min-w-0">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="px-2 py-0.5 bg-[#e0d1ff] text-black border border-black rounded font-mono text-[10px] font-black uppercase">
                  {item.category}
                </span>
                <span className="px-2.5 py-0.5 bg-[#ffdb58] text-black border-2 border-black rounded-md font-mono text-[11px] font-black">
                  {item.metric}
                </span>
              </div>

              <h4 className="text-base sm:text-lg font-black text-black leading-snug">
                {item.title}
              </h4>
              <p className="font-mono text-xs font-bold text-neutral-800 mt-1">
                {item.brand}
              </p>
              <p className="text-xs sm:text-sm font-medium text-neutral-800 leading-relaxed mt-2.5 mb-4">
                {item.summary}
              </p>
            </div>

            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-[#faf8ff] hover:bg-[#a3e635] text-black font-black text-xs uppercase tracking-wider border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all"
            >
              <span>
                {item.url.includes("tiktok.com")
                  ? "Tonton di TikTok"
                  : "Tonton di Instagram"}
              </span>
              <ExternalLink size={14} className="stroke-[2.5]" />
            </a>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
