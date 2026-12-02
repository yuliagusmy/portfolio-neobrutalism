"use client";

import { rateCardData } from "@/lib/data";
import { formatRupiah } from "@/lib/utils";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ArrowDown, Check } from "lucide-react";

interface RateCardPricingProps {
  selectedItemId: string | null;
  onSelectItem: (id: string) => void;
  onJumpToEstimator: () => void;
}

export default function RateCardPricing({
  selectedItemId,
  onSelectItem,
  onJumpToEstimator,
}: RateCardPricingProps) {
  return (
    <>
      {/* 1. Layanan Satuan (Instagram) */}
      <section className="py-8 sm:py-14 bg-[#faf8ff] border-y-2 sm:border-y-3 border-black">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 sm:mb-8">
              <div>
                <p className="font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider text-neutral-800 mb-1">
                  01 / Layanan Satuan (Instagram)
                </p>
                <h2 className="text-[clamp(1.35rem,5vw,2.1rem)] font-black text-black tracking-tight">
                  Tarif Layanan Satuan
                </h2>
              </div>
              <p className="text-xs sm:text-sm font-bold text-neutral-800 max-w-md">
                Klik salah satu layanan untuk dimasukkan ke ringkasan estimasi di bawah.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-2.5 sm:space-y-3">
            {rateCardData.singleServices.map((service, idx) => {
              const isSelected = selectedItemId === service.id;
              return (
                <ScrollReveal key={service.id} delay={idx * 40}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectItem(service.id)}
                    className={`w-full min-h-[56px] p-3.5 sm:px-5 sm:py-4 border-2 sm:border-2.5 border-black rounded-xl flex items-center justify-between gap-3 text-left transition-all cursor-pointer active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 ${
                      isSelected
                        ? "bg-[#a3e635] shadow-[3px_3px_0px_0px_#000]"
                        : "bg-white hover:bg-[#fffbeb] shadow-[2.5px_2.5px_0px_0px_#000] sm:shadow-[3px_3px_0px_0px_#000]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className={`w-6 h-6 rounded-md border-2 border-black flex items-center justify-center shrink-0 ${
                          isSelected ? "bg-black text-white" : "bg-white text-transparent"
                        }`}
                      >
                        <Check size={14} className="stroke-[3]" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm sm:text-base font-black text-black">
                            {service.name}
                          </span>
                          {isSelected ? (
                            <span className="px-2 py-0.5 bg-white text-black border border-black rounded font-mono text-[10px] font-black uppercase">
                              Dipilih
                            </span>
                          ) : null}
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-neutral-800 mt-0.5">
                          {service.detail}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 bg-black text-white border-2 border-black rounded-lg font-mono text-xs sm:text-sm font-black">
                      {formatRupiah(service.price)}
                    </span>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Paket Bundling (Best Value) */}
      <section className="py-8 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 sm:mb-8">
              <div>
                <p className="font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider text-neutral-800 mb-1">
                  02 / Paket Bundling (Best Value)
                </p>
                <h2 className="text-[clamp(1.35rem,5vw,2.1rem)] font-black text-black tracking-tight">
                  Pilih Paket Kolaborasi
                </h2>
              </div>
              {selectedItemId ? (
                <button
                  type="button"
                  onClick={onJumpToEstimator}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#88aaee] hover:bg-[#a388ee] text-black font-black text-xs sm:text-sm uppercase tracking-wider border-2 border-black rounded-xl shadow-[2.5px_2.5px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 transition-all w-fit cursor-pointer"
                >
                  <span>Lihat Estimasi</span>
                  <ArrowDown size={15} className="stroke-[2.5]" />
                </button>
              ) : null}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {rateCardData.bundles.map((bundle, idx) => {
              const isSelected = selectedItemId === bundle.id;
              const isBestSeller = bundle.badge === "BEST SELLER";

              let cardSurface = "bg-[#faf8ff]";
              if (isSelected) {
                cardSurface = "bg-[#a3e635]";
              } else if (isBestSeller) {
                cardSurface = "bg-[#ffdb58]";
              }

              return (
                <ScrollReveal key={bundle.id} delay={idx * 65} className="h-full">
                  <div
                    className={`h-full ${cardSurface} border-2 sm:border-3 border-black rounded-2xl p-4 sm:p-6 shadow-[3px_3px_0px_0px_#000] sm:shadow-[5px_5px_0px_0px_#000] flex flex-col justify-between transition-colors`}
                  >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h3 className="text-lg sm:text-xl font-black text-black tracking-tight">
                        {bundle.name}
                      </h3>
                      {bundle.badge ? (
                        <span className="shrink-0 px-2 py-0.5 bg-black text-white rounded-md font-mono text-[10px] font-black uppercase tracking-wider">
                          {bundle.badge}
                        </span>
                      ) : null}
                    </div>

                    <div className="mb-4">
                      <p className="font-mono text-2xl sm:text-3xl font-black text-black leading-none">
                        {formatRupiah(bundle.price)}
                      </p>
                      {bundle.normalPrice && bundle.normalPrice > bundle.price ? (
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <span className="font-mono text-xs font-bold text-neutral-700 line-through">
                            Normal {formatRupiah(bundle.normalPrice)}
                          </span>
                          <span className="px-2 py-0.5 bg-white text-black border border-black rounded font-mono text-[10px] font-black">
                            Hemat {formatRupiah(bundle.normalPrice - bundle.price)}
                          </span>
                        </div>
                      ) : null}
                    </div>

                    <ul className="space-y-2 mb-5">
                      {bundle.features?.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs sm:text-sm font-bold text-neutral-900"
                        >
                          <Check
                            size={16}
                            className="stroke-[3] text-black shrink-0 mt-0.5"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectItem(bundle.id)}
                    className={`w-full min-h-[44px] px-4 py-2.5 border-2 border-black rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider shadow-[2.5px_2.5px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-black text-white"
                        : "bg-white hover:bg-[#fffbeb] text-black"
                    }`}
                  >
                    {isSelected ? "Paket Dipilih" : "Pilih Paket Ini"}
                  </button>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
