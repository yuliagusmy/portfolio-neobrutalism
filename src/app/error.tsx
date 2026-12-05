"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, Home } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white border-4 border-black p-6 sm:p-8 rounded-2xl shadow-[6px_6px_0px_#000] text-center space-y-5">
        <span className="inline-block bg-[#ff6b6b] text-black text-xs sm:text-sm font-black uppercase tracking-widest px-3.5 py-1.5 border-2.5 border-black rounded-xl shadow-[3px_3px_0px_#000]">
          Terjadi Kendala
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
          Halaman Gagal Dimuat
        </h1>
        <p className="text-sm font-medium text-neutral-700 leading-relaxed">
          Ada gangguan saat menampilkan halaman ini. Silakan muat ulang atau kembali ke beranda.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#ffdb58] hover:bg-[#ffc72c] text-black font-black text-sm px-5 py-2.5 border-3 border-black rounded-xl shadow-[4px_4px_0px_#000] hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[5px_5px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all cursor-pointer"
          >
            <RotateCcw size={16} className="stroke-[2.5]" />
            <span>Coba Lagi</span>
          </button>
          <Link
            href="/"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#faf8ff] hover:bg-[#88aaee] text-black font-black text-sm px-5 py-2.5 border-3 border-black rounded-xl shadow-[4px_4px_0px_#000] hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[5px_5px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all"
          >
            <Home size={16} className="stroke-[2.5]" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
