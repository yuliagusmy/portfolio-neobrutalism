"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { personalInfo, navLinks } from "@/lib/data";
import { useCommandPalette } from "@/components/ui/CommandPalette";
import { useSound } from "@/components/ui/SoundProvider";
import { useToast } from "@/components/ui/ToastProvider";
import { FileDown, FileText, Search, Volume2, VolumeX, Code2 } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { openPalette } = useCommandPalette();
  const { soundEnabled, toggleSound } = useSound();
  const { showToast } = useToast();
  const isRateCardActive =
    pathname === "/rate-card" || pathname.startsWith("/rate-card/");

  const handleToggleSound = () => {
    const next = toggleSound();
    showToast(
      next ? "Suara efek tombol aktif" : "Suara efek tombol dimatikan",
      "info"
    );
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-2.5 sm:p-3 md:p-5 transition-all pointer-events-none">
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between transition-all md:px-6 md:py-3.5 md:bg-white md:border-3 md:border-black md:rounded-2xl md:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
          scrolled ? "md:bg-white/95 md:backdrop-blur-md md:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]" : ""
        }`}
      >
        {/* Mobile-only Quick Access Pill for Rate Card */}
        <Link
          href="/rate-card"
          aria-current={isRateCardActive ? "page" : undefined}
          className={`pointer-events-auto md:hidden min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 font-black text-xs sm:text-sm uppercase tracking-wider text-black border-2.5 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all ${
            isRateCardActive ? "bg-[#a3e635]" : "bg-[#ffdb58]"
          }`}
        >
          <FileText size={15} className="stroke-[2.5] shrink-0" />
          <span>Rate Card</span>
        </Link>

        {/* Brand Logo + Mobile Quick Search */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Buka pencarian cepat (Ctrl+K)"
            className="md:hidden min-h-[40px] w-10 h-10 inline-flex items-center justify-center bg-white hover:bg-[#ffdb58] text-black border-2.5 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all cursor-pointer"
          >
            <Search size={16} className="stroke-[2.5]" />
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 group font-black text-base sm:text-lg md:text-2xl tracking-tight text-black bg-white border-2.5 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] px-3 py-1.5 md:p-0 md:bg-transparent md:border-0 md:shadow-none hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 bg-[#bc95d4] border-2 border-black rounded-lg sm:rounded-xl font-black text-sm sm:text-base md:text-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:rotate-6 group-hover:scale-105 transition-transform">
              <Code2 size={18} className="stroke-[2.8]" aria-hidden="true" />
            </span>
            <span className="font-extrabold tracking-tight">
              {personalInfo.brand}
              <span className="text-[#a388ee]">.</span>
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 text-xs font-black uppercase bg-[#88aaee] text-black border-2 border-black rounded-md shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] -rotate-3">
              Portfolio
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav aria-label="Navigasi Utama" className="pointer-events-auto hidden md:flex items-center gap-1 lg:gap-1.5">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`px-2 lg:px-3 py-1.5 font-bold text-xs lg:text-sm whitespace-nowrap rounded-xl border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all ${
                  isActive
                    ? "bg-[#bc95d4] text-black border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] translate-x-[-1px] translate-y-[-1px]"
                    : "border-transparent text-neutral-800 hover:border-black hover:bg-[#ffdb58] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons on Desktop */}
        <div className="pointer-events-auto hidden md:flex items-center gap-1.5 lg:gap-2 shrink-0">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Buka pencarian cepat (Ctrl+K)"
            title="Pencarian cepat (Ctrl+K)"
            className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#faf8ff] hover:bg-[#ffdb58] text-black font-mono font-black text-xs border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all cursor-pointer"
          >
            <Search size={14} className="stroke-[2.5]" />
            <span className="hidden lg:inline">Ctrl+K</span>
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? "Matikan suara tombol" : "Aktifkan suara tombol"}
            title={soundEnabled ? "Suara tombol aktif" : "Suara tombol mati"}
            className={`min-h-[38px] w-9 h-9 inline-flex items-center justify-center text-black border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all cursor-pointer ${
              soundEnabled ? "bg-[#a3e635] hover:bg-[#86efac]" : "bg-white hover:bg-neutral-100"
            }`}
          >
            {soundEnabled ? (
              <Volume2 size={15} className="stroke-[2.5]" />
            ) : (
              <VolumeX size={15} className="stroke-[2.5]" />
            )}
          </button>

          <a
            href={personalInfo.cvLink}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 lg:px-3.5 py-1.5 font-black text-xs lg:text-sm uppercase tracking-wider whitespace-nowrap bg-[#a388ee] hover:bg-[#88aaee] text-black border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
          >
            <FileDown size={16} className="stroke-[2.5]" />
            <span className="hidden lg:inline">Download CV</span>
            <span className="lg:hidden">CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}
