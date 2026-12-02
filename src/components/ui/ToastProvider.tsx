"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Info, X } from "lucide-react";

type ToastVariant = "success" | "info";

interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = "success") => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, message, variant }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 2600);
    },
    []
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {mounted && toasts.length > 0
        ? createPortal(
            <div
              role="status"
              aria-live="polite"
              className="fixed top-16 md:top-24 right-3 sm:right-6 z-[60] flex flex-col gap-2 w-[calc(100vw-1.5rem)] max-w-sm pointer-events-none print:hidden"
            >
              {toasts.map((toast) => {
                const isSuccess = toast.variant === "success";
                return (
                  <div
                    key={toast.id}
                    className={`pointer-events-auto flex items-center justify-between gap-2.5 px-3.5 py-2.5 border-2 sm:border-2.5 border-black rounded-xl shadow-[3px_3px_0px_0px_#000] text-black animate-in fade-in slide-in-from-top-2 duration-150 ${
                      isSuccess ? "bg-[#a3e635]" : "bg-[#fffbeb]"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-6 h-6 bg-white border-2 border-black rounded-md flex items-center justify-center shrink-0">
                        {isSuccess ? (
                          <Check size={14} className="stroke-[3]" />
                        ) : (
                          <Info size={14} className="stroke-[2.5]" />
                        )}
                      </span>
                      <p className="text-xs sm:text-sm font-black leading-snug">
                        {toast.message}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => dismissToast(toast.id)}
                      aria-label="Tutup notifikasi"
                      className="w-7 h-7 bg-white hover:bg-[#ffdb58] border-2 border-black rounded-lg flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <X size={13} className="stroke-[2.5]" />
                    </button>
                  </div>
                );
              })}
            </div>,
            document.body
          )
        : null}
    </ToastContext.Provider>
  );
}
