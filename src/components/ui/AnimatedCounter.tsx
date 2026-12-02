"use client";

import { useEffect, useRef, useState } from "react";

interface ParsedMetric {
  target: number;
  decimals: number;
  hasThousandsDot: boolean;
  suffix: string;
}

function parseMetric(raw: string): ParsedMetric | null {
  const match = raw.trim().match(/^(\d+(?:\.\d+)?)([a-zA-Z%+]*)$/);
  if (!match) return null;

  const numPart = match[1];
  const suffix = match[2] ?? "";

  if (numPart.includes(".")) {
    const [, afterDot] = numPart.split(".");
    if (afterDot.length === 3 && suffix === "+") {
      return {
        target: Number(numPart.replace(".", "")),
        decimals: 0,
        hasThousandsDot: true,
        suffix,
      };
    }
    return {
      target: Number(numPart),
      decimals: afterDot.length,
      hasThousandsDot: false,
      suffix,
    };
  }

  return {
    target: Number(numPart),
    decimals: 0,
    hasThousandsDot: false,
    suffix,
  };
}

function formatAnimated(current: number, parsed: ParsedMetric): string {
  if (parsed.hasThousandsDot) {
    const rounded = Math.round(current).toString();
    return rounded.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + parsed.suffix;
  }
  if (parsed.decimals > 0) {
    return current.toFixed(parsed.decimals) + parsed.suffix;
  }
  return Math.round(current).toString() + parsed.suffix;
}

export default function AnimatedCounter({ value }: { value: string }) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const parsed = parseMetric(value);
    const node = spanRef.current;
    if (!parsed || !node) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const duration = 700;
        const start = performance.now();

        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(formatAnimated(parsed.target * eased, parsed));

          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setDisplay(value);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={spanRef}>{display}</span>;
}
