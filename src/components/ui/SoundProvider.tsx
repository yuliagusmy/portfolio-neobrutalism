"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  playClick as rawClick,
  playPop as rawPop,
  playSuccess as rawSuccess,
} from "@/lib/sound";

const STORAGE_KEY = "nb_sound_enabled";

interface SoundContextValue {
  soundEnabled: boolean;
  toggleSound: () => boolean;
  playPop: () => void;
  playSuccess: () => void;
}

const SoundContext = createContext<SoundContextValue>({
  soundEnabled: true,
  toggleSound: () => true,
  playPop: () => {},
  playSuccess: () => {},
});

export function useSound() {
  return useContext(SoundContext);
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "false") {
        setSoundEnabled(false);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (!soundEnabled) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest("a, button, [role='button']");
      if (!interactive) return;
      rawClick();
    };

    document.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [soundEnabled]);

  const toggleSound = useCallback(() => {
    const nextValue = !soundEnabled;
    setSoundEnabled(nextValue);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(nextValue));
    } catch {
      // Ignore storage access errors
    }
    if (nextValue) rawPop();
    return nextValue;
  }, [soundEnabled]);

  const playPop = useCallback(() => {
    if (soundEnabled) rawPop();
  }, [soundEnabled]);

  const playSuccess = useCallback(() => {
    if (soundEnabled) rawSuccess();
  }, [soundEnabled]);

  return (
    <SoundContext.Provider
      value={{ soundEnabled, toggleSound, playPop, playSuccess }}
    >
      {children}
    </SoundContext.Provider>
  );
}
