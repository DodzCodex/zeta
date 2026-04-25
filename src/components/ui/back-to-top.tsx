"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState, useRef, useCallback } from "react";

export function BackToTop() {
  // Initialize as false on both SSR and initial client render to avoid hydration mismatch
  const [visible, setVisible] = useState<boolean>(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isMountedRef = useRef(true);

  // Stable scroll handler with useCallback
  const handleScroll = useCallback(() => {
    // Hide button immediately when scrolling starts
    setVisible(false);

    // Clear existing timeout
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    // Show button 300ms after scrolling stops (only if scrolled > 300px)
    scrollTimeoutRef.current = setTimeout(() => {
      if (isMountedRef.current && window.scrollY > 300) {
        setVisible(true);
      }
    }, 300);
  }, []);

  useEffect(() => {
    isMountedRef.current = true;

    // Check initial scroll position after mount using requestAnimationFrame
    // to avoid synchronous setState in effect (hydration safety)
    const rafId = requestAnimationFrame(() => {
      if (window.scrollY > 300) {
        setVisible(true);
      }
    });

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      isMountedRef.current = false;
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      cancelAnimationFrame(rafId);
    };
  }, [handleScroll]);

  const scrollToTop = useCallback(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, []);

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      data-testid="back-to-top"
      className={`
        fixed bottom-6 right-6 z-50
        flex items-center justify-center gap-3
        rounded-full bg-[#886DFF]/10 backdrop-blur-md border border-[#886DFF]/30
        transition-all duration-300 ease-out hover:bg-[#886DFF]/20
        focus:outline-none focus:ring-2 focus:ring-[#886DFF] focus:ring-offset-2 focus:ring-offset-[#0B0D1A]
        h-12 w-12 p-0
        md:h-auto md:w-auto md:flex-col md:px-3 md:pt-3 md:pb-5
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12 pointer-events-none"}
      `}
    >
      {/* Icon circle */}
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#886DFF] text-white md:h-10 md:w-10">
        <ArrowUp
          className="h-6 w-6 md:h-6 md:w-6"
          strokeWidth={2}
          aria-hidden="true"
        />
      </span>

      {/* Text label - desktop only */}
      <span
        className="hidden md:inline text-[10px] md:text-xs font-medium tracking-wider text-gray-500"
        style={{
          writingMode: "vertical-lr",
          textOrientation: "mixed",
          transform: "rotate(180deg)",
        }}
      >
        BACK TO TOP
      </span>
    </button>
  );
}
