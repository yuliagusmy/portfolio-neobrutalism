"use client";

import React, { useEffect, useRef, useState } from "react";

interface MarkerHighlightProps {
  children: React.ReactNode;
  color?: string;
}

export default function MarkerHighlight({
  children,
  color = "#ffdb58",
}: MarkerHighlightProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      setDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className="relative inline-block">
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 18"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1 left-0 w-full h-3 sm:h-3.5 z-0"
      >
        <path
          d="M 3 12 Q 55 4, 110 10 T 217 8"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          style={{
            strokeDasharray: 240,
            strokeDashoffset: drawn ? 0 : 240,
            transition: "stroke-dashoffset 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </svg>
    </span>
  );
}
