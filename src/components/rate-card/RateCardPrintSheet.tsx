"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import RateCardPrintPage1 from "./RateCardPrintPage1";
import RateCardPrintPage2 from "./RateCardPrintPage2";

export default function RateCardPrintSheet() {
  return (
    <div className="min-h-screen py-4 px-3 sm:px-6 flex flex-col items-center gap-6 print:p-0 print:gap-0 print:bg-white">
      {/* Screen-only toolbar */}
      <div className="w-full max-w-[210mm] flex flex-wrap items-center justify-between gap-3 bg-white border-2 border-black rounded-xl p-3 shadow-[3px_3px_0px_0px_#000] print:hidden">
        <Link
          href="/rate-card"
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 bg-[#faf8ff] hover:bg-[#ffdb58] text-black font-black text-xs uppercase tracking-wider border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
        >
          <ArrowLeft size={15} className="stroke-[2.5]" />
          <span>Kembali ke Rate Card</span>
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 bg-[#a3e635] hover:bg-[#86efac] text-black font-black text-xs uppercase tracking-wider border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
        >
          <Printer size={15} className="stroke-[2.5]" />
          <span>Cetak / Simpan PDF</span>
        </button>
      </div>

      <RateCardPrintPage1 />
      <RateCardPrintPage2 />
    </div>
  );
}
