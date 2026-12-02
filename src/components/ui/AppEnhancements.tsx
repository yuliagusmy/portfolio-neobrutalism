"use client";

import React from "react";
import { ToastProvider } from "./ToastProvider";
import { SoundProvider } from "./SoundProvider";
import { CommandPaletteProvider } from "./CommandPalette";

export default function AppEnhancements({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ToastProvider>
      <SoundProvider>
        <CommandPaletteProvider>{children}</CommandPaletteProvider>
      </SoundProvider>
    </ToastProvider>
  );
}
