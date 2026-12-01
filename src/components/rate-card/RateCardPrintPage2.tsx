import { rateCardData } from "@/lib/data";
import { formatRupiah } from "@/lib/utils";
import { Check } from "lucide-react";

export default function RateCardPrintPage2() {
  return (
    <article className="rate-card-sheet w-[210mm] h-[297mm] bg-[#faf8ff] p-[10mm] flex flex-col justify-between border-2 border-black shadow-[6px_6px_0px_0px_#000] print:border-0">
      <div className="space-y-3.5">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 pb-2 border-b-2 border-black">
          <span className="px-3 py-1 bg-[#ffdb58] text-black border-2 border-black rounded-lg font-mono text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#000]">
            Official Rate Card {rateCardData.year}
          </span>
          <span className="px-3 py-1 bg-[#a3e635] text-black border-2 border-black rounded-lg font-mono text-[11px] font-black">
            Free Mirroring TikTok di Semua Paket Reels
          </span>
        </div>

        {/* 01 / Layanan Satuan */}
        <div>
          <h2 className="font-mono text-[11px] font-black uppercase tracking-wider text-black mb-1.5">
            01 / Layanan Satuan (Instagram)
          </h2>
          <div className="space-y-1.5">
            {rateCardData.singleServices.map((service) => (
              <div
                key={service.id}
                className="px-3 py-1.5 bg-white border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_#000] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="text-xs font-black text-black">
                    {service.name}
                  </span>
                  <span className="text-[11px] font-medium text-neutral-800 ml-2">
                    ({service.detail})
                  </span>
                </div>
                <span className="shrink-0 px-2.5 py-0.5 bg-black text-white rounded-md font-mono text-xs font-black">
                  {formatRupiah(service.price)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 02 / Paket Bundling */}
        <div>
          <h2 className="font-mono text-[11px] font-black uppercase tracking-wider text-black mb-1.5">
            02 / Paket Bundling (Best Value)
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {rateCardData.bundles.map((bundle) => {
              const isBest = bundle.badge === "BEST SELLER";
              return (
                <div
                  key={bundle.id}
                  className={`${
                    isBest ? "bg-[#ffdb58]" : "bg-white"
                  } border-2 border-black rounded-xl p-3 shadow-[3px_3px_0px_0px_#000] flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-1 mb-1">
                      <h3 className="text-sm font-black text-black">
                        {bundle.name}
                      </h3>
                      {bundle.badge ? (
                        <span className="px-1.5 py-0.5 bg-black text-white rounded font-mono text-[9px] font-black">
                          {bundle.badge}
                        </span>
                      ) : null}
                    </div>
                    <p className="font-mono text-xl font-black text-black leading-none">
                      {formatRupiah(bundle.price)}
                    </p>
                    {bundle.normalPrice ? (
                      <p className="mt-1 font-mono text-[10px] font-bold text-neutral-800">
                        <span className="line-through">
                          {formatRupiah(bundle.normalPrice)}
                        </span>{" "}
                        (Hemat {formatRupiah(bundle.normalPrice - bundle.price)})
                      </p>
                    ) : null}
                    <ul className="mt-2 space-y-1">
                      {bundle.features?.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-1.5 text-[10.5px] font-bold text-neutral-900 leading-tight"
                        >
                          <Check size={12} className="stroke-[3] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 03 / Add-Ons & Ketentuan */}
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-6 space-y-1.5">
            <h2 className="font-mono text-[11px] font-black uppercase tracking-wider text-black">
              03 / Add-Ons Opsional
            </h2>
            {rateCardData.addons.map((addon) => (
              <div
                key={addon.id}
                className="p-2 bg-white border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_#000] flex items-center justify-between gap-2"
              >
                <span className="text-[11px] font-extrabold text-black leading-tight">
                  {addon.name}
                </span>
                <span className="shrink-0 px-2 py-0.5 bg-[#fffbeb] border border-black rounded font-mono text-[10.5px] font-black text-black">
                  {addon.displayPrice}
                </span>
              </div>
            ))}
          </div>

          <div className="col-span-6 bg-white border-2 border-black rounded-xl p-3 shadow-[2px_2px_0px_0px_#000]">
            <h2 className="font-mono text-[11px] font-black uppercase tracking-wider text-black mb-1.5">
              Ketentuan Kerja Sama
            </h2>
            <ol className="list-decimal list-inside space-y-1 text-[10.5px] font-bold text-neutral-900 leading-snug">
              {rateCardData.terms.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ol>
          </div>
        </div>

        {/* 04 / Jasa Tambahan UMKM */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h2 className="font-mono text-[11px] font-black uppercase tracking-wider text-black">
              04 / Jasa Social Media Management &amp; Remote Video Editing UMKM
            </h2>
            <span className="font-mono text-[10px] font-bold text-neutral-800">
              *Saldo Meta Ads terpisah
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {rateCardData.managementPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`${
                  pkg.badge ? "bg-[#e0d1ff]" : "bg-white"
                } border-2 border-black rounded-xl p-2.5 shadow-[2px_2px_0px_0px_#000]`}
              >
                <p className="text-xs font-black text-black">{pkg.name}</p>
                <p className="font-mono text-[10.5px] font-black text-black bg-[#fffbeb] border border-black rounded px-1.5 py-0.5 inline-block mt-1">
                  {pkg.priceRange}
                </p>
                <p className="mt-1.5 text-[10px] font-medium text-neutral-900 leading-snug">
                  {pkg.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Booking CTA Bar */}
      <div className="space-y-1.5">
        <div className="bg-black text-white border-2 border-black rounded-xl px-4 py-2.5 flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-black uppercase text-[#ffdb58]">
              Booking &amp; Kolaborasi
            </p>
            <p className="text-xs font-bold text-white">
              Pilih paket langsung di kalkulator web atau hubungi WhatsApp / DM Instagram.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 font-mono text-[10.5px] font-black">
            <a
              href={`https://wa.me/${rateCardData.whatsappNumber}`}
              className="px-2.5 py-1.5 bg-[#a3e635] text-black rounded-lg border border-white"
            >
              WA: +6285341920479
            </a>
            <a
              href={rateCardData.instagramUrl}
              className="px-2.5 py-1.5 bg-[#ffdb58] text-black rounded-lg border border-white"
            >
              IG: {rateCardData.handle}
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[11px] font-black text-black">
          <a
            href="https://portofolio-yuliagus.vercel.app/rate-card"
            className="underline"
          >
            Kalkulator Interaktif: portofolio-yuliagus.vercel.app/rate-card
          </a>
          <span>Halaman 2 / 2</span>
        </div>
      </div>
    </article>
  );
}
