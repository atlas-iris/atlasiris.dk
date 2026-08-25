"use client";

import { useEffect } from "react";

// Ends the opening early on the first scroll, tap or key press, and no later
// than 5.2 s regardless (the sequence ends at about 4 s on a slow start). The sequence itself is CSS (styles/_motion.scss),
// keyed off html.intro, which the inline script in layout.tsx sets before
// first paint on the first load of a session.
export function IntroControl() {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro")) return;

    const done = () => {
      html.classList.add("intro-done");
      for (const ev of events) window.removeEventListener(ev, done);
      window.clearTimeout(timer);
    };
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    for (const ev of events) window.addEventListener(ev, done, { passive: true });
    const timer = window.setTimeout(done, 5200);
    return done;
  }, []);

  return null;
}
