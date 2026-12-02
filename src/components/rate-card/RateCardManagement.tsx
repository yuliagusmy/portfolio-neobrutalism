"use client";

import { rateCardData } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";

export default function RateCardManagement() {
  const handleDiscussPackage = (packageName: string, priceRange: string) => {
    const message = [
      `Halo Agus (${rateCardData.handle}), saya tertarik mendiskusikan jasa Social Media Management & Video Editing (${packageName}, kisaran ${priceRange}).`,
      "",
      "Boleh info ketersediaan waktu untuk ngobrolin kebutuhan brand kami?",
    ].join("\n");

    const url = `https://wa.me/${rateCardData.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="py-8 sm:py-14 bg-white border-t-2 sm:border-t-3 border-black">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 sm:mb-8">
            <div>
              <p className="font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider text-neutral-800 mb-1">
                04 / Jasa Tambahan untuk UMKM &amp; Brand
              </p>
              <h2 className="text-[clamp(1.35rem,5vw,2.1rem)] font-black text-black tracking-tight">
                Social Media Management &amp; Remote Video Editing
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-bold text-neutral-800 max-w-md">
              Untuk UMKM atau brand lokal Makassar yang butuh produksi konten rutin IG Reels, TikTok, dan setup Meta Ads.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {rateCardData.managementPackages.map((pkg, idx) => {
            const isRecommended = pkg.badge === "REKOMENDASI";
            return (
              <ScrollReveal key={pkg.id} delay={idx * 65} className="h-full">
                <div
                  className={`h-full ${
                    isRecommended ? "bg-[#ffdb58]" : "bg-[#faf8ff]"
                  } border-2 sm:border-3 border-black rounded-2xl p-4 sm:p-6 shadow-[3px_3px_0px_0px_#000] sm:shadow-[5px_5px_0px_0px_#000] flex flex-col justify-between min-w-0`}
                >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <h3 className="text-lg sm:text-xl font-black text-black tracking-tight">
                      {pkg.name}
                    </h3>
                    {pkg.badge ? (
                      <span className="shrink-0 px-2 py-0.5 bg-black text-white rounded-md font-mono text-[10px] font-black uppercase tracking-wider">
                        {pkg.badge}
                      </span>
                    ) : null}
                  </div>

                  <p className="font-mono text-sm sm:text-base font-black text-black bg-white border-2 border-black rounded-lg px-3 py-1.5 inline-block mb-3">
                    {pkg.priceRange}
                  </p>

                  <p className="text-xs sm:text-sm font-medium text-neutral-900 leading-relaxed mb-4">
                    {pkg.summary}
                  </p>

                  <ul className="space-y-2 mb-5">
                    {pkg.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm font-bold text-neutral-900"
                      >
                        <Check
                          size={15}
                          className="stroke-[3] text-black shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleDiscussPackage(pkg.name, pkg.priceRange)}
                  className="w-full min-h-[44px] px-4 py-2.5 bg-white hover:bg-[#a3e635] text-black font-black text-xs sm:text-sm uppercase tracking-wider border-2 border-black rounded-xl shadow-[2.5px_2.5px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <WhatsAppIcon size={16} className="shrink-0" />
                  <span>Diskusikan Paket Ini</span>
                </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <p className="mt-4 text-xs sm:text-sm font-bold text-neutral-800">
          Catatan: Budget saldo iklan Meta Ads dibayarkan terpisah sesuai kebutuhan dan target brand.
        </p>
      </div>
    </section>
  );
}
