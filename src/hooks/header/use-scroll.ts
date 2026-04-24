"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export function useScroll(threshold: number) {
  const [scrolled, setScrolled] = useState(false);
  const lastScrolledRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastScrollYRef = useRef(0);

  const onScroll = useCallback(() => {
    // Cancel any pending RAF
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    // Throttle to ~60fps using RAF
    rafRef.current = requestAnimationFrame(() => {
      // Only update if scroll position changed significantly
      if (Math.abs(window.scrollY - lastScrollYRef.current) > 1) {
        lastScrollYRef.current = window.scrollY;
        const newScrolled = window.scrollY > threshold;

        // Only update state if value actually changed
        if (newScrolled !== lastScrolledRef.current) {
          lastScrolledRef.current = newScrolled;
          setScrolled(newScrolled);
        }
      }
    });
  }, [threshold]);

  useEffect(() => {
    // Use passive: true for better scroll performance
    window.addEventListener("scroll", onScroll, { passive: true });

    // Initial check
    const initialScrolled = window.scrollY > threshold;
    lastScrolledRef.current = initialScrolled;
    setScrolled(initialScrolled);
    lastScrollYRef.current = window.scrollY;

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [onScroll, threshold]);

  return scrolled;
}
