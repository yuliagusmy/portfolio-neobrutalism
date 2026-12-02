"use client";

import { useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  rateCardData,
  type RateCardAddon,
  type RateCardService,
} from "@/lib/data";
import { formatRupiah } from "@/lib/utils";
import { useSound } from "@/components/ui/SoundProvider";
import { useToast } from "@/components/ui/ToastProvider";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Check, Copy, FileText, RotateCcw } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";

interface RateCardEstimatorProps {
  selectedItem: RateCardService | null;
  selectedAddonIds: string[];
  onToggleAddon: (addonId: string) => void;
  onReset: () => void;
}

function getAddonAmount(
  addon: RateCardAddon,
  basePrice: number,
  includedInBundle: boolean
): number {
  if (includedInBundle) return 0;
  if (addon.type === "fixed") return addon.amount ?? 0;
  return Math.round((basePrice * (addon.percent ?? 0)) / 100);
}

export default function RateCardEstimator({
  selectedItem,
  selectedAddonIds,
  onToggleAddon,
  onReset,
}: RateCardEstimatorProps) {
  const [copied, setCopied] = useState(false);
  const { playSuccess } = useSound();
  const { showToast } = useToast();

  const basePrice = selectedItem?.price ?? 0;
  const activeAddons = rateCardData.addons.filter((addon) => {
    if (!selectedAddonIds.includes(addon.id)) return false;
    if (addon.id === "pin-reels" && selectedItem?.includesPinReels) return false;
    return true;
  });

  const addonsTotal = activeAddons.reduce(
    (sum, addon) => sum + getAddonAmount(addon, basePrice, false),
    0
  );
  const grandTotal = basePrice + addonsTotal;

  const buildSummaryText = () => {
    if (!selectedItem) {
      return `Halo Agus (${rateCardData.handle}), saya ingin berdiskusi untuk kolaborasi konten / brief custom.`;
    }
    const addonLines =
      activeAddons.length > 0
        ? activeAddons
            .map(
              (a) =>
                `- ${a.name} (${formatRupiah(getAddonAmount(a, basePrice, false))})`
            )
            .join("\n")
        : "- Tanpa add-on tambahan";

    return [
      `Halo Agus (${rateCardData.handle}), saya ingin memesan kolaborasi Rate Card ${rateCardData.year}:`,
      "",
      `Pilihan: ${selectedItem.name} (${formatRupiah(selectedItem.price)})`,
      `Detail: ${selectedItem.detail}`,
      "Add-Ons:",
      addonLines,
      "",
      `Total Estimasi: ${formatRupiah(grandTotal)}`,
      "",
      "Mohon info ketersediaan jadwal produksi.",
    ].join("\n");
  };

  const handleWhatsAppBooking = () => {
    playSuccess();
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#a388ee", "#88aaee", "#ffdb58", "#a3e635"],
      });
    } catch {
      // Ignore confetti errors if canvas is unavailable
    }

    const url = `https://wa.me/${rateCardData.whatsappNumber}?text=${encodeURIComponent(
      buildSummaryText()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      playSuccess();
      showToast("Ringkasan paket disalin, siap paste ke DM!", "success");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="estimator"
      className="py-8 sm:py-14 bg-[#faf8ff] border-t-2 sm:border-t-3 border-black scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left: Add-Ons & Ketentuan */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal>
              <div>
                <p className="font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider text-neutral-800 mb-1">
                  03 / Add-Ons &amp; Ketentuan
                </p>
                <h2 className="text-[clamp(1.35rem,5vw,2.1rem)] font-black text-black tracking-tight">
                  Tambahan Kebutuhan Campaign
                </h2>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={50}>
              <div className="space-y-3">
              {rateCardData.addons.map((addon) => {
                const includedInBundle =
                  addon.id === "pin-reels" && Boolean(selectedItem?.includesPinReels);
                const checked =
                  includedInBundle || selectedAddonIds.includes(addon.id);
                const calculated = getAddonAmount(
                  addon,
                  basePrice,
                  includedInBundle
                );

                return (
                  <button
                    key={addon.id}
                    type="button"
                    disabled={includedInBundle}
                    aria-pressed={checked}
                    onClick={() => onToggleAddon(addon.id)}
                    className={`w-full min-h-[56px] p-3.5 sm:p-4 border-2 sm:border-2.5 border-black rounded-xl text-left flex items-start justify-between gap-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 ${
                      includedInBundle
                        ? "bg-[#e0d1ff] opacity-90 cursor-not-allowed"
                        : checked
                          ? "bg-[#a3e635] shadow-[3px_3px_0px_0px_#000] cursor-pointer active:translate-x-1 active:translate-y-1 active:shadow-none"
                          : "bg-white hover:bg-[#fffbeb] shadow-[2.5px_2.5px_0px_0px_#000] cursor-pointer active:translate-x-1 active:translate-y-1 active:shadow-none"
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 w-6 h-6 rounded-md border-2 border-black flex items-center justify-center shrink-0 ${
                          checked ? "bg-black text-white" : "bg-white text-transparent"
                        }`}
                      >
                        <Check size={14} className="stroke-[3]" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm sm:text-base font-black text-black">
                            {addon.name}
                          </span>
                          {includedInBundle ? (
                            <span className="px-2 py-0.5 bg-white text-black border border-black rounded font-mono text-[10px] font-black">
                              Termasuk di Paket Lengkap (Rp0)
                            </span>
                          ) : null}
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-neutral-800 mt-0.5 leading-snug">
                          {addon.note}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="inline-block px-2.5 py-1 bg-white text-black border-2 border-black rounded-lg font-mono text-xs sm:text-sm font-black">
                        {addon.displayPrice}
                      </span>
                      {selectedItem && !includedInBundle && addon.type === "percent" ? (
                        <p className="font-mono text-[11px] font-bold text-neutral-900 mt-1">
                          +{formatRupiah(calculated)}
                        </p>
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>
            </ScrollReveal>

            {/* Terms Box */}
            <ScrollReveal delay={90}>
              <div className="bg-white border-2 sm:border-2.5 border-black rounded-2xl p-4 sm:p-5 shadow-[2.5px_2.5px_0px_0px_#000] sm:shadow-[4px_4px_0px_0px_#000]">
              <h3 className="font-mono text-xs sm:text-sm font-black uppercase tracking-wider text-black mb-3">
                Ketentuan Kerja Sama
              </h3>
              <ol className="space-y-2 list-decimal list-inside text-xs sm:text-sm font-bold text-neutral-900 leading-relaxed">
                {rateCardData.terms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ol>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Summary & Booking Card */}
          <div id="estimator-summary" className="lg:col-span-5 lg:sticky lg:top-28 scroll-mt-24">
            <ScrollReveal delay={70}>
              <div className="bg-[#fffbeb] border-2 sm:border-3 border-black rounded-2xl p-4 sm:p-6 shadow-[3.5px_3.5px_0px_0px_#000] sm:shadow-[6px_6px_0px_0px_#000] space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b-2 border-black">
                <div>
                  <p className="font-mono text-[11px] font-black uppercase text-neutral-800">
                    Ringkasan Estimasi
                  </p>
                  <h3 className="text-lg sm:text-xl font-black text-black">
                    Booking Kolaborasi
                  </h3>
                </div>
                {selectedItem || selectedAddonIds.length > 0 ? (
                  <button
                    type="button"
                    onClick={onReset}
                    className="min-h-[40px] px-2.5 py-1 bg-white hover:bg-neutral-100 text-black border-2 border-black rounded-lg font-mono text-[11px] font-black inline-flex items-center gap-1 cursor-pointer active:translate-x-0.5 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                  >
                    <RotateCcw size={12} className="stroke-[2.5]" />
                    <span>Reset</span>
                  </button>
                ) : null}
              </div>

              {selectedItem ? (
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-black text-black">{selectedItem.name}</p>
                      <p className="text-xs font-medium text-neutral-800">
                        {selectedItem.detail}
                      </p>
                    </div>
                    <span className="font-mono font-black text-black shrink-0">
                      {formatRupiah(selectedItem.price)}
                    </span>
                  </div>

                  {activeAddons.map((addon) => (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                    >
                      <span className="font-bold text-neutral-900">
                        + {addon.name} ({addon.displayPrice})
                      </span>
                      <span className="font-mono font-black text-black shrink-0">
                        {formatRupiah(getAddonAmount(addon, basePrice, false))}
                      </span>
                    </div>
                  ))}

                  <div className="pt-3 border-t-2 border-dashed border-black flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xs font-black uppercase text-black">
                      Total Estimasi
                    </span>
                    <span className="font-mono text-2xl sm:text-3xl font-black text-black">
                      {formatRupiah(grandTotal)}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-neutral-800 leading-snug">
                    Estimasi bersifat indikatif. Detail brief dan jadwal tayang dikonfirmasi saat diskusi.
                  </p>
                </div>
              ) : (
                <div className="p-3.5 bg-white border-2 border-black rounded-xl text-xs sm:text-sm font-bold text-neutral-900 leading-relaxed">
                  Belum ada layanan atau paket dipilih. Pilih salah satu layanan satuan atau paket bundling di atas untuk menghitung estimasi biaya, atau langsung ajukan brief custom lewat WhatsApp.
                </div>
              )}

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleWhatsAppBooking}
                  className="w-full min-h-[48px] px-4 py-3 bg-[#a3e635] hover:bg-[#86efac] text-black font-black text-xs sm:text-sm uppercase tracking-wider border-2 sm:border-2.5 border-black rounded-xl shadow-[3px_3px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <WhatsAppIcon size={18} className="shrink-0" />
                  <span>
                    {selectedItem
                      ? "Pesan via WhatsApp"
                      : "Konsultasi Brief Custom"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full min-h-[44px] px-4 py-2.5 bg-white hover:bg-[#ffdb58] text-black font-black text-xs sm:text-sm uppercase tracking-wider border-2 border-black rounded-xl shadow-[2.5px_2.5px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? (
                    <Check size={16} className="stroke-[2.8] shrink-0" />
                  ) : (
                    <Copy size={16} className="stroke-[2.5] shrink-0" />
                  )}
                  <span>
                    {copied
                      ? "Ringkasan Disalin"
                      : "Salin Ringkasan untuk DM"}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={rateCardData.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3 py-2 bg-[#88aaee] hover:bg-[#a388ee] text-black font-black text-xs uppercase tracking-wider border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all inline-flex items-center justify-center gap-1.5"
                  >
                    <InstagramIcon size={15} className="shrink-0" />
                    <span>DM Instagram</span>
                  </a>
                  <Link
                    href="/rate-card/print"
                    className="min-h-[44px] px-3 py-2 bg-white hover:bg-[#ffdb58] text-black font-black text-xs uppercase tracking-wider border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all inline-flex items-center justify-center gap-1.5"
                  >
                    <FileText size={15} className="stroke-[2.5] shrink-0" />
                    <span>Lihat PDF</span>
                  </Link>
                </div>
              </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
