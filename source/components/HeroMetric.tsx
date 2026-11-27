"use client";

import { useEffect, useRef, useState } from "react";

const duration = 1800;

export function HeroMetric({ before }: { before?: string }) {
  const metricRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(12);
  const [phase, setPhase] = useState<"idle" | "counting" | "complete">("idle");

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let introFinished = false;
    let started = preference.matches;
    let frame = 0;

    function startIfReady() {
      if (!visible || !introFinished || started || preference.matches) return;
      started = true;
      setValue(45);
      setPhase("counting");
      let start: number | undefined;
      function tick(now: number) {
        start ??= now + 300;
        const progress = Math.max(0, Math.min((now - start) / duration, 1));
        const eased = 1 - Math.pow(1 - progress, 1.5);
        setValue(Math.ceil(45 - 33 * eased));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
        else setPhase("complete");
      }
      frame = window.requestAnimationFrame(tick);
    }

    function onIntroFinished() {
      introFinished = true;
      startIfReady();
    }

    function onPreferenceChange() {
      if (!preference.matches) return;
      window.cancelAnimationFrame(frame);
      setValue(12);
      setPhase("complete");
      started = true;
    }

    if (preference.matches) setPhase("complete");

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          startIfReady();
        }, { threshold: 0.2 })
      : undefined;
    if (observer && metricRef.current) observer.observe(metricRef.current);
    else visible = true;
    window.addEventListener("portfolio:intro-finished", onIntroFinished);
    preference.addEventListener("change", onPreferenceChange);

    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("portfolio:intro-finished", onIntroFinished);
      preference.removeEventListener("change", onPreferenceChange);
    };
  }, []);

  return <div ref={metricRef} className={`hero-metric hero-metric--${phase}`} aria-hidden="true">
    <noscript><style>{`.hero-metric--idle .old-time { visibility: visible !important; } .hero-metric--idle .new-time { color: inherit !important; } .hero-metric--idle .new-time::before { content: none !important; }`}</style></noscript>
    <div className="old-time">{before} <span>antes</span></div>
    <div className="visual-line"><span /></div>
    <div className="new-time">{value}<span>h</span></div>
  </div>;
}
