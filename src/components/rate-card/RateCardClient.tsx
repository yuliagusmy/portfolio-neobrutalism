"use client";

import { useState } from "react";
import { rateCardData } from "@/lib/data";
import RateCardHero from "./RateCardHero";
import RateCardPricing from "./RateCardPricing";
import RateCardEstimator from "./RateCardEstimator";
import RateCardManagement from "./RateCardManagement";

const allServices = [...rateCardData.singleServices, ...rateCardData.bundles];

export default function RateCardClient() {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(
    "paket-lengkap"
  );
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);

  const selectedItem =
    allServices.find((item) => item.id === selectedItemId) ?? null;

  const handleSelectItem = (id: string) => {
    const nextItem = allServices.find((item) => item.id === id);
    setSelectedItemId(id);
    if (nextItem?.includesPinReels) {
      setSelectedAddonIds((prev) => prev.filter((a) => a !== "pin-reels"));
    }
  };

  const handleToggleAddon = (addonId: string) => {
    if (addonId === "pin-reels" && selectedItem?.includesPinReels) return;
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleJumpToEstimator = () => {
    const el = document.getElementById("estimator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleReset = () => {
    setSelectedItemId(null);
    setSelectedAddonIds([]);
  };

  return (
    <div>
      <RateCardHero />
      <RateCardPricing
        selectedItemId={selectedItemId}
        onSelectItem={handleSelectItem}
        onJumpToEstimator={handleJumpToEstimator}
      />
      <RateCardEstimator
        selectedItem={selectedItem}
        selectedAddonIds={selectedAddonIds}
        onToggleAddon={handleToggleAddon}
        onReset={handleReset}
      />
      <RateCardManagement />
    </div>
  );
}
