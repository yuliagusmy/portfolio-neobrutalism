import { creatorHighlights, personalInfo, rateCardData } from "@/lib/data";
import { ExternalLink, MapPin } from "lucide-react";

export default function RateCardPrintPage1() {
  const verifiedReels = creatorHighlights
    .filter(
      (item) =>
        item.url.includes("/reel/") ||
        item.url.includes("/video/") ||
        item.url.includes("/p/")
    )
    .slice(0, 4);

  return (
    <article className="rate-card-sheet w-[210mm] h-[297mm] bg-[#e0d1ff] bg-neo-dots p-[11mm] flex flex-col justify-between border-2 border-black shadow-[6px_6px_0px_0px_#000] print:border-0">
      <div className="space-y-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 pb-2.5 border-b-2 border-black">
          <span className="px-3 py-1 bg-[#ffdb58] text-black border-2 border-black rounded-lg font-mono text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#000]">
            Media Kit &amp; Rate Card {rateCardData.year}
          </span>
          <div className="flex items-center gap-3 font-mono text-xs font-black text-black">
            <span>{rateCardData.handle}</span>
            <a
              href="https://portofolio-yuliagus.vercel.app/rate-card"
              className="underline"
            >
              portofolio-yuliagus.vercel.app/rate-card
            </a>
          </div>
        </div>

        {/* Creator Hero */}
        <div className="grid grid-cols-12 gap-5 items-stretch">
          <div className="col-span-4 bg-[#a388ee] border-2.5 border-black rounded-2xl p-3 shadow-[4px_4px_0px_0px_#000] flex flex-col justify-between">
            <div className="flex items-center justify-between pb-1.5 mb-2 border-b-2 border-black">
              <span className="font-mono text-[10px] font-black bg-white text-black px-1.5 py-0.5 rounded border border-black">
                CREATOR {rateCardData.year}
              </span>
              <span className="font-mono text-[10px] font-bold text-black">
                {rateCardData.handle}
              </span>
            </div>
            <img
              src={personalInfo.creatorImage}
              alt={rateCardData.creatorName}
              loading="eager"
              className="w-full h-[210px] object-cover object-[center_24%] border-2 border-black rounded-xl bg-[#ffdb58]"
            />
            <div className="mt-2.5 flex items-center justify-center gap-1.5 bg-white text-black px-2.5 py-1 border-2 border-black rounded-lg font-bold text-[11px] shadow-[2px_2px_0px_0px_#000]">
              <MapPin size={12} className="stroke-[2.5] shrink-0" />
              <span>{rateCardData.location}</span>
            </div>
          </div>

          <div className="col-span-8 flex flex-col justify-between gap-3">
            <div>
              <h1 className="text-[36px] font-black text-black leading-[1.06] tracking-tight">
                {rateCardData.creatorName}
              </h1>
              <p className="mt-1 text-base font-extrabold text-neutral-900">
                {rateCardData.creatorRole}
              </p>
              <p className="mt-2.5 text-[13px] font-medium text-neutral-900 leading-relaxed bg-white border-2 border-black rounded-xl p-3 shadow-[3px_3px_0px_0px_#000]">
                {rateCardData.about}
              </p>
            </div>

            <div className="bg-[#fffbeb] border-2 border-black rounded-xl p-3 shadow-[3px_3px_0px_0px_#000]">
              <p className="font-mono text-[10px] font-black uppercase tracking-wider text-black mb-1">
                Kekuatan Audiens
              </p>
              <p className="text-[12.5px] font-bold text-neutral-900 leading-snug">
                {rateCardData.audienceStrength}
              </p>
            </div>
          </div>
        </div>

        {/* Audience & Insight */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-mono text-xs font-black uppercase tracking-wider text-black">
              Audiens &amp; Insight Instagram &amp; TikTok
            </h2>
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 bg-[#fffbeb] border-2 border-black rounded-md font-mono text-[10px] font-black text-black">
                Stabil: {rateCardData.stableViewsRange}
              </span>
              <span className="px-2 py-0.5 bg-white border-2 border-black rounded-md font-mono text-[10px] font-black text-black">
                Threads: {rateCardData.threadsFollowers}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {rateCardData.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`p-3 border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000] ${
                  idx === 3 ? "bg-[#ffdb58]" : "bg-white"
                }`}
              >
                <p className="font-mono text-2xl font-black text-black leading-none">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-[11px] font-extrabold text-neutral-900 leading-tight">
                  {metric.label}
                </p>
                {metric.note ? (
                  <p className="mt-1 font-mono text-[10px] font-bold text-neutral-800">
                    ({metric.note})
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <a
              href={rateCardData.tiktokUrl}
              className="w-full px-3 py-1.5 bg-[#a3e635] border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_#000] flex items-center justify-between gap-2 font-mono text-[10.5px] font-black text-black"
            >
              <span>TikTok Mirroring ({rateCardData.tiktokHandle}): {rateCardData.tiktokProof}</span>
              <span className="underline shrink-0">tiktok.com/{rateCardData.tiktokHandle}</span>
            </a>
          </div>
        </div>

        {/* Past Collaborations */}
        <div className="bg-white border-2 border-black rounded-xl p-3.5 shadow-[3px_3px_0px_0px_#000]">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider text-black mb-2">
            Kolaborasi Terdahulu
          </p>
          <div className="flex flex-wrap gap-1.5">
            {rateCardData.pastCollaborations.map((brand) => (
              <span
                key={brand}
                className="px-2.5 py-1 bg-[#fffbeb] text-black border-2 border-black rounded-lg text-[11px] font-black shadow-[1.5px_1.5px_0px_0px_#000]"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* Verified Reels */}
        <div className="bg-white border-2 border-black rounded-xl p-3.5 shadow-[3px_3px_0px_0px_#000]">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider text-black mb-2">
            Bukti Konten Terverifikasi (Klik untuk Tonton)
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {verifiedReels.map((reel) => (
              <a
                key={reel.url}
                href={reel.url}
                className="p-2.5 bg-[#faf8ff] border-2 border-black rounded-xl flex items-center justify-between gap-2 shadow-[2px_2px_0px_0px_#000]"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-black text-black truncate">
                    {reel.metric}
                  </p>
                  <p className="text-[11px] font-bold text-neutral-900 truncate">
                    {reel.brand}
                  </p>
                  <p className="text-[10px] font-medium text-neutral-700 truncate">
                    {reel.title}
                  </p>
                </div>
                <ExternalLink size={13} className="stroke-[2.5] shrink-0 text-black" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Sheet 1 Footer */}
      <div className="pt-2.5 border-t-2 border-black flex items-center justify-between font-mono text-[11px] font-black text-black">
        <span>Media Kit &amp; Rate Card {rateCardData.year} | {rateCardData.handle}</span>
        <span>Halaman 1 / 2</span>
      </div>
    </article>
  );
}
