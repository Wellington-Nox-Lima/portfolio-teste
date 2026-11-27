"use client";

import { useEffect } from "react";

export function ScrollExperience() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = document.querySelectorAll<HTMLElement>(
      ".impact, " +
      ".intro .section-heading h2, .difference h2, .practice .section-heading h2, .career h2, .contact h2",
    );
    let observer: IntersectionObserver | undefined;

    function configureHighlights() {
      observer?.disconnect();
      targets.forEach((target) => target.classList.remove("is-in-view"));
      if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

      observer = new IntersectionObserver(
        (entries) => entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in-view");
          observer?.unobserve(entry.target);
        }),
        { rootMargin: "-8% 0px -12%", threshold: 0.12 },
      );
      targets.forEach((target) => observer?.observe(target));
    }

    function handleAnchorClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      const hash = link?.getAttribute("href");
      if (!link || !hash || hash === "#") return;

      let id: string;
      try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: event.detail === 0 || reducedMotion.matches ? "instant" : "smooth", block: "start" });
    }

    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    configureHighlights();
    reducedMotion.addEventListener("change", configureHighlights);
    document.addEventListener("click", handleAnchorClick);
    return () => {
      observer?.disconnect();
      reducedMotion.removeEventListener("change", configureHighlights);
      document.removeEventListener("click", handleAnchorClick);
      targets.forEach((target) => target.classList.remove("is-in-view"));
    };
  }, []);

  return null;
}
