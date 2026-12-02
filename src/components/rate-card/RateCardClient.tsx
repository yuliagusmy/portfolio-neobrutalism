"use client";

import { useState } from "react";
import { rateCardData } from "@/lib/data";
import { useSound } from "@/components/ui/SoundProvider";
import RateCardHero from "./RateCardHero";
import RateCardPricing from "./RateCardPricing";
import RateCardEstimator from "./RateCardEstimator";
import RateCardManagement from "./RateCardManagement";
import RateCardFloatingCart from "./RateCardFloatingCart";

const allServices = [...rateCardData.singleServices, ...rateCardData.bundles];

export default function RateCardClient() {
  const { playPop } = useSound();
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);

  const selectedItem =
    allServices.find((item) => item.id === selectedItemId) ?? null;

  const basePrice = selectedItem?.price ?? 0;
  const activeAddons = rateCardData.addons.filter((addon) => {
    if (!selectedAddonIds.includes(addon.id)) return false;
    if (addon.id === "pin-reels" && selectedItem?.includesPinReels) return false;
    return true;
  });
  const addonsTotal = activeAddons.reduce((sum, addon) => {
    if (addon.type === "fixed") return sum + (addon.amount ?? 0);
    return sum + Math.round((basePrice * (addon.percent ?? 0)) / 100);
  }, 0);
  const grandTotal = basePrice + addonsTotal;

  const handleSelectItem = (id: string) => {
    playPop();
    if (selectedItemId === id) {
      setSelectedItemId(null);
      setSelectedAddonIds([]);
      return;
    }
    const nextItem = allServices.find((item) => item.id === id);
    setSelectedItemId(id);
    if (nextItem?.includesPinReels) {
      setSelectedAddonIds((prev) => prev.filter((a) => a !== "pin-reels"));
    }
  };

  const handleToggleAddon = (addonId: string) => {
    if (addonId === "pin-reels" && selectedItem?.includesPinReels) return;
    playPop();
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

  const handleJumpToSummary = () => {
    const el =
      document.getElementById("estimator-summary") ??
      document.getElementById("estimator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleReset = () => {
    setSelectedItemId(null);
    setSelectedAddonIds([]);
  };

  return (
    <div className="pb-16 md:pb-12">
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
      <RateCardFloatingCart
        selectedItem={selectedItem}
        activeAddonsCount={activeAddons.length}
        grandTotal={grandTotal}
        onJumpToSummary={handleJumpToSummary}
        onReset={handleReset}
      />
    </div>
  );
}
