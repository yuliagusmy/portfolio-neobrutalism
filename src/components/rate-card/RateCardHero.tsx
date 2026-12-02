"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { creatorHighlights, personalInfo, rateCardData } from "@/lib/data";
import {
  Calculator,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  MapPin,
} from "lucide-react";
import { InstagramIcon, TikTokIcon } from "@/components/icons";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import MarkerHighlight from "@/components/ui/MarkerHighlight";

export default function RateCardHero() {
  const proofRailRef = useRef<HTMLDivElement>(null);

  const verifiedReels = creatorHighlights
    .filter(
      (item) =>
        item.url.includes("/reel/") ||
        item.url.includes("/video/") ||
        item.url.includes("/p/")
    )
    .slice(0, 6);

  const scrollProofRail = (direction: "left" | "right") => {
    proofRailRef.current?.scrollBy({
      left: direction === "left" ? -280 : 280,
      behavior: "smooth",
    });
  };
  return (
    <section className="relative pt-16 pb-8 sm:pt-16 sm:pb-14 md:pt-8 md:pb-16 bg-neo-dots overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 space-y-6 sm:space-y-10">
        {/* Top Media Kit Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
          {/* Left: Creator Photo Card */}
          <div className="lg:col-span-4">
            <div className="relative max-w-[280px] sm:max-w-[320px] mx-auto bg-[#a388ee] border-2 sm:border-3 border-black rounded-2xl p-3 sm:p-4 shadow-[3px_3px_0px_0px_#000] sm:shadow-[5px_5px_0px_0px_#000]">
              <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b-2 border-black">
                <span className="font-mono text-[11px] font-black bg-white text-black px-2 py-0.5 rounded border border-black">
                  MEDIA KIT {rateCardData.year}
                </span>
                <span className="font-mono text-[11px] font-bold text-black truncate">
                  {rateCardData.handle}
                </span>
              </div>

              <div className="relative aspect-[4/5] w-full bg-[#ffdb58] border-2 border-black rounded-xl overflow-hidden shadow-[2px_2px_0px_0px_#000]">
                <Image
                  src={personalInfo.creatorImage}
                  alt={rateCardData.creatorName}
                  fill
                  sizes="(max-width: 640px) 260px, 320px"
                  style={{ objectPosition: "center 24%" }}
                  className="object-cover"
                  priority
                />
              </div>

              <div className="mt-3 flex items-center justify-center gap-1.5 bg-white text-black px-3 py-1.5 border-2 border-black rounded-xl font-bold text-xs shadow-[2px_2px_0px_0px_#000]">
                <MapPin size={14} className="stroke-[2.5] shrink-0" />
                <span>{rateCardData.location}</span>
              </div>
            </div>
          </div>

          {/* Right: Creator Summary & Direct Actions */}
          <div className="lg:col-span-8 min-w-0 space-y-4 sm:space-y-5">
            <div className="inline-block px-3 py-1 bg-[#ffdb58] text-black border-2 border-black rounded-xl font-mono font-black text-[11px] sm:text-xs uppercase tracking-wider shadow-[2.5px_2.5px_0px_0px_#000]">
              Media Kit &amp; Rate Card {rateCardData.year}
            </div>

            <div>
              <h1 className="text-[clamp(1.9rem,7.5vw,3.4rem)] font-black text-black leading-[1.08] tracking-tight">
                <MarkerHighlight color="#ffdb58">
                  {rateCardData.creatorName}
                </MarkerHighlight>
              </h1>
              <p className="mt-1.5 text-sm sm:text-base md:text-lg font-bold text-neutral-800">
                {rateCardData.creatorRole}
              </p>
            </div>

            <p className="text-sm sm:text-base font-medium text-neutral-900 leading-relaxed max-w-2xl">
              {rateCardData.about}
            </p>

            {/* Audience Strength Callout */}
            <div className="bg-[#fffbeb] border-2 sm:border-2.5 border-black rounded-xl p-3.5 sm:p-4 shadow-[2.5px_2.5px_0px_0px_#000] sm:shadow-[4px_4px_0px_0px_#000] max-w-2xl">
              <p className="font-mono text-[11px] font-black uppercase tracking-wider text-black mb-1">
                Kekuatan Audiens
              </p>
              <p className="text-xs sm:text-sm font-bold text-neutral-900 leading-relaxed">
                {rateCardData.audienceStrength}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 pt-1">
              <a
                href="#estimator"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 bg-[#ffdb58] hover:bg-[#ffc72c] text-black font-black text-xs sm:text-sm uppercase tracking-wider border-2 sm:border-2.5 border-black rounded-xl shadow-[3px_3px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 transition-all"
              >
                <Calculator size={16} className="stroke-[2.5] shrink-0" />
                <span>Hitung &amp; Pesan Paket</span>
              </a>

              <Link
                href="/rate-card/print"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 bg-white hover:bg-[#fffbeb] text-black font-black text-xs sm:text-sm uppercase tracking-wider border-2 sm:border-2.5 border-black rounded-xl shadow-[3px_3px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 transition-all"
              >
                <FileText size={16} className="stroke-[2.5] shrink-0" />
                <span>Lihat PDF</span>
              </Link>

              <a
                href={rateCardData.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 bg-[#a3e635] hover:bg-[#86efac] text-black font-black text-xs sm:text-sm uppercase tracking-wider border-2 sm:border-2.5 border-black rounded-xl shadow-[3px_3px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 transition-all"
              >
                <InstagramIcon size={16} className="shrink-0" />
                <span>{rateCardData.handle}</span>
              </a>

              <a
                href={rateCardData.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 bg-[#88aaee] hover:bg-[#a388ee] text-black font-black text-xs sm:text-sm uppercase tracking-wider border-2 sm:border-2.5 border-black rounded-xl shadow-[3px_3px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 transition-all"
              >
                <TikTokIcon size={16} className="shrink-0" />
                <span>{rateCardData.tiktokHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Audience & Insight Metrics */}
        <div className="space-y-3">
          <h2 className="font-mono text-xs sm:text-sm font-black uppercase tracking-wider text-black">
            Audiens &amp; Insight Instagram
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {rateCardData.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`p-3.5 sm:p-5 border-2 sm:border-3 border-black rounded-xl sm:rounded-2xl shadow-[2.5px_2.5px_0px_0px_#000] sm:shadow-[4px_4px_0px_0px_#000] min-w-0 ${
                  idx === 3 ? "bg-[#ffdb58]" : "bg-white"
                }`}
              >
                <p className="font-mono text-2xl sm:text-3xl md:text-4xl font-black text-black tracking-tight">
                  <AnimatedCounter value={metric.value} />
                </p>
                <p className="mt-1 text-xs sm:text-sm font-bold text-neutral-900 leading-snug">
                  {metric.label}
                </p>
                {metric.note ? (
                  <p className="mt-1 font-mono text-[10px] sm:text-xs font-bold text-neutral-800">
                    ({metric.note})
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-3 pt-1">
            <span className="px-3 py-1.5 bg-[#fffbeb] text-black border-2 border-black rounded-xl font-mono text-xs font-black shadow-[2px_2px_0px_0px_#000]">
              Rentang Views Stabil: {rateCardData.stableViewsRange}
            </span>
            <span className="px-3 py-1.5 bg-[#e0d1ff] text-black border-2 border-black rounded-xl font-mono text-xs font-black shadow-[2px_2px_0px_0px_#000]">
              Threads: {rateCardData.threadsFollowers} followers
            </span>
            <a
              href={rateCardData.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-[#a3e635] hover:bg-[#86efac] text-black border-2 border-black rounded-xl font-mono text-xs font-black shadow-[2px_2px_0px_0px_#000] inline-flex items-center gap-1.5 active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              <TikTokIcon size={13} className="shrink-0" />
              <span>TikTok FYP: {rateCardData.tiktokProof}</span>
            </a>
          </div>
        </div>

        {/* Past Collaborations & Verified Reel Proofs */}
        <div className="bg-white border-2 sm:border-3 border-black rounded-xl sm:rounded-2xl p-3.5 sm:p-5 shadow-[2.5px_2.5px_0px_0px_#000] sm:shadow-[4px_4px_0px_0px_#000] space-y-4 min-w-0">
          <div>
            <p className="font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider text-black mb-2.5 sm:mb-3">
              Kolaborasi Terdahulu
            </p>
            <div className="flex flex-wrap gap-2">
              {rateCardData.pastCollaborations.map((brand) => (
                <span
                  key={brand}
                  className="px-2.5 py-1 sm:px-3 sm:py-1.5 bg-[#fffbeb] text-black border-2 border-black rounded-lg text-xs sm:text-sm font-bold shadow-[1.5px_1.5px_0px_0px_#000]"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t-2 border-dashed border-neutral-300 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-3">
              <p className="font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider text-black">
                Bukti Konten &amp; Kolaborasi Terverifikasi
              </p>

              <span className="md:hidden px-2 py-0.5 bg-[#fffbeb] border border-black rounded font-mono text-[10px] font-black text-black shrink-0">
                Geser ke kanan
              </span>

              <div className="hidden md:flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollProofRail("left")}
                  aria-label="Geser bukti konten ke kiri"
                  className="w-9 h-9 bg-white hover:bg-[#ffdb58] text-black border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft size={16} className="stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollProofRail("right")}
                  aria-label="Geser bukti konten ke kanan"
                  className="w-9 h-9 bg-white hover:bg-[#ffdb58] text-black border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight size={16} className="stroke-[2.5]" />
                </button>
              </div>
            </div>

            <div
              ref={proofRailRef}
              className="flex overflow-x-auto snap-x snap-mandatory gap-3 sm:gap-3.5 pb-2 pt-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {verifiedReels.map((reel) => {
                const isTikTok = reel.url.includes("tiktok.com");
                return (
                  <a
                    key={reel.url}
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 w-[235px] sm:w-[250px] lg:w-[260px] snap-start bg-[#faf8ff] hover:bg-[#fffbeb] text-black border-2 border-black rounded-2xl p-3.5 shadow-[3px_3px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="px-2 py-0.5 bg-[#e0d1ff] text-black border border-black rounded-md font-mono text-[10px] font-black uppercase">
                          {reel.category}
                        </span>
                        <span
                          aria-hidden="true"
                          className="w-7 h-7 bg-white border-2 border-black rounded-lg flex items-center justify-center shrink-0"
                        >
                          {isTikTok ? (
                            <TikTokIcon size={13} />
                          ) : (
                            <InstagramIcon size={13} />
                          )}
                        </span>
                      </div>

                      <div
                        className={`inline-block px-2.5 py-1 border-2 border-black rounded-lg font-mono text-xs font-black text-black ${
                          isTikTok ? "bg-[#a3e635]" : "bg-[#ffdb58]"
                        }`}
                      >
                        {reel.metric}
                      </div>

                      <h3 className="text-sm font-black text-black leading-snug line-clamp-2 mt-2">
                        {reel.title}
                      </h3>
                      <p className="font-mono text-[11px] font-bold text-neutral-800 mt-1 truncate">
                        {reel.brand}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t-2 border-dashed border-black/25 flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-black">
                      <span>
                        {isTikTok ? "Tonton di TikTok" : "Tonton di Instagram"}
                      </span>
                      <ExternalLink size={13} className="stroke-[2.5] shrink-0" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
