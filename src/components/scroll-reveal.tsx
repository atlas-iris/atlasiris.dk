"use client";

import { useEffect } from "react";

// Adds .revealed to [data-reveal] elements as they enter the viewport.
// globals.css only hides those elements while <html> has the .anim class,
// which layout.tsx stamps before first paint, so no-JS visitors see
// everything.
export function ScrollReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const el of els) el.classList.add("revealed");
      return;
    }
    const pending = new Set(els);
    const reveal = (el: Element) => {
      el.classList.add("revealed");
      pending.delete(el);
      io.unobserve(el);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.1 },
    );
    for (const el of els) io.observe(el);

    // Catch-up: while the main thread is busy (a large image decoding as it
    // enters view) the observer can miss elements that scroll past. On the
    // next quiet frame anything already above the fold is revealed too, so a
    // section can never stay invisible behind the reader.
    let raf = 0;
    const sweep = () => {
      raf = 0;
      for (const el of Array.from(pending)) {
        if (el.getBoundingClientRect().top < window.innerHeight - 60) reveal(el);
      }
      if (!pending.size) window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sweep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
