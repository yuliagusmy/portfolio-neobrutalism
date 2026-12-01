"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { rateCardData } from "@/lib/data";
import { ArrowLeft, ExternalLink, FileDown } from "lucide-react";
import RateCardPrintPage1 from "./RateCardPrintPage1";
import RateCardPrintPage2 from "./RateCardPrintPage2";

const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

function ScaledSheet({ children }: { children: React.ReactNode }) {
  return children;
}

export default function RateCardPrintSheet() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateScale = () => {
      const width = node.clientWidth;
      if (width > 0) {
        setScale(Math.min(1, width / A4_WIDTH_PX));
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const scaledStyle =
    scale < 1
      ? {
          width: Math.round(A4_WIDTH_PX * scale),
          height: Math.round(A4_HEIGHT_PX * scale),
        }
      : undefined;

  const innerStyle =
    scale < 1
      ? {
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          width: A4_WIDTH_PX,
          height: A4_HEIGHT_PX,
        }
      : undefined;

  return (
    <div className="min-h-screen pt-16 pb-24 sm:pt-16 md:pt-4 md:pb-10 px-3 sm:px-6 flex flex-col items-center gap-5 sm:gap-6 print:p-0 print:gap-0 print:bg-white">
      {/* Screen-only toolbar */}
      <div className="w-full max-w-[794px] flex flex-wrap items-center justify-between gap-2.5 bg-white border-2 border-black rounded-xl p-2.5 sm:p-3 shadow-[3px_3px_0px_0px_#000] print:hidden">
        <Link
          href="/rate-card"
          className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#faf8ff] hover:bg-[#ffdb58] text-black font-black text-xs uppercase tracking-wider border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all"
        >
          <ArrowLeft size={15} className="stroke-[2.5]" />
          <span>Kembali</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={rateCardData.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#ffdb58] hover:bg-[#ffc72c] text-black font-black text-xs uppercase tracking-wider border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all"
          >
            <ExternalLink size={15} className="stroke-[2.5]" />
            <span>Buka File PDF</span>
          </a>

          <a
            href={rateCardData.pdfUrl}
            download={rateCardData.pdfFileName}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#a3e635] hover:bg-[#86efac] text-black font-black text-xs uppercase tracking-wider border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all"
          >
            <FileDown size={15} className="stroke-[2.5]" />
            <span>Unduh PDF</span>
          </a>
        </div>
      </div>

      {/* Responsive A4 Preview Container */}
      <div
        ref={containerRef}
        className="w-full max-w-[794px] flex flex-col items-center gap-5 sm:gap-6 print:max-w-none print:w-auto print:gap-0"
      >
        <div
          style={scaledStyle}
          className="relative overflow-hidden print:!w-auto print:!h-auto print:!overflow-visible"
        >
          <div
            style={innerStyle}
            className="print:!transform-none print:!w-auto print:!h-auto"
          >
            <ScaledSheet>
              <RateCardPrintPage1 />
            </ScaledSheet>
          </div>
        </div>

        <div
          style={scaledStyle}
          className="relative overflow-hidden print:!w-auto print:!h-auto print:!overflow-visible"
        >
          <div
            style={innerStyle}
            className="print:!transform-none print:!w-auto print:!h-auto"
          >
            <ScaledSheet>
              <RateCardPrintPage2 />
            </ScaledSheet>
          </div>
        </div>
      </div>
    </div>
  );
}
