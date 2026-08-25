"use client";

import { useEffect, useRef } from "react";

// The route's compass. Its needle points at the header's "Book et opkald"
// button (data-compass-target) and keeps pointing there as the page scrolls.
// On first reveal it spins once and settles onto the target. Under reduced
// motion, or without the target, it simply points north.
export function Compass() {
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    const needle = ref.current;
    const target = document.querySelector<HTMLElement>("[data-compass-target]");
    if (!needle || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const angleTo = () => {
      const c = needle.getBoundingClientRect();
      const t = target.getBoundingClientRect();
      const dx = t.left + t.width / 2 - (c.left + c.width / 2);
      const dy = t.top + t.height / 2 - (c.top + c.height / 2);
      return (Math.atan2(dy, dx) * 180) / Math.PI + 90; // 0 = north
    };

    let raf = 0;
    let spun = false;
    const point = () => {
      raf = 0;
      if (spun) needle.style.transform = `rotate(${angleTo().toFixed(1)}deg)`;
    };
    const onMove = () => {
      if (!raf) raf = requestAnimationFrame(point);
    };

    // Entrance: one full spin that lands on the target, then live tracking.
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || spun) return;
        io.disconnect();
        const end = angleTo();
        const anim = needle.animate([{ transform: "rotate(-540deg)" }, { transform: `rotate(${end}deg)` }], {
          duration: 1600,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)",
        });
        anim.finished
          .catch(() => undefined)
          .finally(() => {
            spun = true;
            point();
          });
      },
      { threshold: 0.5 },
    );
    io.observe(needle);
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onMove);
      window.removeEventListener("resize", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="route__compass" aria-hidden="true">
      <span>N</span>
      <svg viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="20" fill="none" stroke="#4f8dff" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="2" fill="#4f8dff" />
        <g className="needle" ref={ref}>
          <path d="M24 6 L29 24 L24 22 L19 24 Z" fill="#4f8dff" />
          <path d="M24 42 L29 24 L24 26 L19 24 Z" fill="#c9d6ec" />
        </g>
      </svg>
    </div>
  );
}
