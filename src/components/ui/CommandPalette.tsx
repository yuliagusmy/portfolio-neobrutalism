"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  navLinks,
  personalInfo,
  rateCardData,
  socialLinks,
} from "@/lib/data";
import { useSound } from "./SoundProvider";
import { useToast } from "./ToastProvider";
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FileDown,
  FileText,
  Search,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

interface CommandItem {
  id: string;
  label: string;
  group: "Navigasi" | "Aksi Cepat" | "Sosial Media";
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteContextValue {
  openPalette: () => void;
  closePalette: () => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextValue>({
  openPalette: () => {},
  closePalette: () => {},
});

export function useCommandPalette() {
  return useContext(CommandPaletteContext);
}

export function CommandPaletteProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { soundEnabled, toggleSound, playPop, playSuccess } = useSound();
  const { showToast } = useToast();

  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openPalette = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    setIsOpen(true);
    playPop();
  }, [playPop]);

  const closePalette = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setActiveIndex(0);
            playPop();
          }
          return next;
        });
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, playPop]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const commands = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = navLinks.map((link) => ({
      id: `nav-${link.href}`,
      label: link.name,
      group: "Navigasi",
      keywords: `${link.name} ${link.href} halaman`,
      icon: <ArrowRight size={15} className="stroke-[2.5]" />,
      run: () => {
        closePalette();
        router.push(link.href);
      },
    }));

    const pdfPreviewCommand: CommandItem = {
      id: "nav-rate-card-print",
      label: "Preview Rate Card PDF (A4)",
      group: "Navigasi",
      keywords: "pdf print cetak rate card media kit",
      icon: <FileText size={15} className="stroke-[2.5]" />,
      run: () => {
        closePalette();
        router.push("/rate-card/print");
      },
    };

    const actionCommands: CommandItem[] = [
      {
        id: "action-copy-email",
        label: `Salin Email (${personalInfo.email})`,
        group: "Aksi Cepat",
        keywords: "email copy salin kontak mail",
        icon: <Copy size={15} className="stroke-[2.5]" />,
        run: async () => {
          closePalette();
          try {
            await navigator.clipboard.writeText(personalInfo.email);
            playSuccess();
            showToast("Email berhasil disalin ke clipboard!", "success");
          } catch {
            showToast("Gagal menyalin email", "info");
          }
        },
      },
      {
        id: "action-whatsapp",
        label: "Chat WhatsApp Kolaborasi",
        group: "Aksi Cepat",
        keywords: "whatsapp wa chat booking kolaborasi",
        icon: <ExternalLink size={15} className="stroke-[2.5]" />,
        run: () => {
          closePalette();
          window.open(
            `https://wa.me/${rateCardData.whatsappNumber}`,
            "_blank",
            "noopener,noreferrer"
          );
        },
      },
      {
        id: "action-cv",
        label: "Download CV Terbaru",
        group: "Aksi Cepat",
        keywords: "cv resume download unduh",
        icon: <FileDown size={15} className="stroke-[2.5]" />,
        run: () => {
          closePalette();
          window.open(personalInfo.cvLink, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-sound",
        label: soundEnabled
          ? "Suara Efek Tombol: Aktif (Klik untuk Matikan)"
          : "Suara Efek Tombol: Mati (Klik untuk Aktifkan)",
        group: "Aksi Cepat",
        keywords: "sound audio suara mute unmute efek",
        icon: soundEnabled ? (
          <Volume2 size={15} className="stroke-[2.5]" />
        ) : (
          <VolumeX size={15} className="stroke-[2.5]" />
        ),
        run: () => {
          const next = toggleSound();
          showToast(
            next ? "Suara efek tombol aktif" : "Suara efek tombol dimatikan",
            "info"
          );
        },
      },
    ];

    const socialCommands: CommandItem[] = socialLinks.map((social) => ({
      id: `social-${social.name}`,
      label: `Buka ${social.name}`,
      group: "Sosial Media",
      keywords: `${social.name} ${social.url} sosial`,
      icon: <ExternalLink size={15} className="stroke-[2.5]" />,
      run: () => {
        closePalette();
        window.open(social.url, "_blank", "noopener,noreferrer");
      },
    }));

    return [...navCommands, pdfPreviewCommand, ...actionCommands, ...socialCommands];
  }, [
    closePalette,
    playSuccess,
    router,
    showToast,
    soundEnabled,
    toggleSound,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0 ? 0 : (prev + 1) % filtered.length
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0
          ? 0
          : (prev - 1 + filtered.length) % filtered.length
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <CommandPaletteContext.Provider value={{ openPalette, closePalette }}>
      {children}
      {mounted && isOpen
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Pencarian cepat portofolio"
              onClick={closePalette}
              className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-[2px] flex items-start justify-center pt-16 sm:pt-24 px-3 sm:px-4 print:hidden"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg bg-white border-3 border-black rounded-2xl shadow-[6px_6px_0px_0px_#000] overflow-hidden animate-in fade-in zoom-in-95 duration-150"
              >
                <div className="flex items-center gap-2.5 px-3.5 py-3 bg-[#fffbeb] border-b-2.5 border-black">
                  <Search size={18} className="stroke-[2.5] text-black shrink-0" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setActiveIndex(0);
                    }}
                    onKeyDown={handleInputKeyDown}
                    placeholder="Cari halaman, rate card, salin email..."
                    className="w-full bg-transparent text-sm font-bold text-black placeholder:text-neutral-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={closePalette}
                    aria-label="Tutup pencarian cepat"
                    className="w-9 h-9 bg-white hover:bg-[#ff6b6b] border-2 border-black rounded-lg flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <X size={16} className="stroke-[2.5]" />
                  </button>
                </div>

                <div className="max-h-[60vh] overflow-y-auto p-2.5 space-y-1">
                  {filtered.length === 0 ? (
                    <p className="p-4 text-center text-xs sm:text-sm font-bold text-neutral-800">
                      Tidak ada perintah yang cocok untuk &ldquo;{query}&rdquo;.
                    </p>
                  ) : (
                    filtered.map((item, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.run}
                          className={`w-full min-h-[44px] px-3 py-2 rounded-xl border-2 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            isActive
                              ? "bg-[#ffdb58] border-black shadow-[2px_2px_0px_0px_#000]"
                              : "bg-white border-transparent hover:bg-[#faf8ff]"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-7 h-7 bg-white border-2 border-black rounded-lg flex items-center justify-center shrink-0">
                              {item.icon}
                            </span>
                            <span className="text-xs sm:text-sm font-black text-black truncate">
                              {item.label}
                            </span>
                          </div>
                          <span className="px-2 py-0.5 bg-white border border-black rounded font-mono text-[10px] font-black text-black shrink-0">
                            {item.group}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>

                <div className="px-3.5 py-2 bg-[#faf8ff] border-t-2 border-black flex items-center justify-between font-mono text-[10px] font-bold text-neutral-800">
                  <span>Navigasi: Panah + Enter</span>
                  <span>Esc untuk tutup</span>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </CommandPaletteContext.Provider>
  );
}
