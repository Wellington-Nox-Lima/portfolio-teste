"use client";

import { useEffect, useRef, useState } from "react";

const message = "Tecnologia que cuida de pessoas.";
const typingInterval = 45;
const readingPause = 1100;
const exitDuration = 1000;

export function IntroScreen() {
  const [open, setOpen] = useState(false);
  const [length, setLength] = useState(0);
  const [exiting, setExiting] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const revealTimer = useRef<number | undefined>(undefined);

  function revealSite() {
    document.documentElement.classList.add("intro-reveal");
    window.clearTimeout(revealTimer.current);
    revealTimer.current = window.setTimeout(() => {
      document.documentElement.classList.remove("intro-reveal");
    }, 2000);
  }

  function finish() {
    revealSite();
    setOpen(false);
    window.dispatchEvent(new Event("portfolio:intro-finished"));
  }

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setOpen(true);
    return () => {
      window.clearTimeout(revealTimer.current);
      document.documentElement.classList.remove("intro-reveal");
    };
  }, []);

  useEffect(() => {
    if (!open || !overlayRef.current) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const siblings = Array.from(document.body.children)
      .filter((element): element is HTMLElement => element instanceof HTMLElement && element !== overlayRef.current)
      .map((element) => ({ element, wasInert: element.inert }));

    siblings.forEach(({ element }) => { element.inert = true; });
    document.body.style.overflow = "hidden";
    skipRef.current?.focus({ preventScroll: true });

    let typed = 0;
    const interval = window.setInterval(() => {
      typed += 1;
      setLength(typed);
      if (typed >= message.length) window.clearInterval(interval);
    }, typingInterval);
    const exitTimer = window.setTimeout(() => {
      revealSite();
      setExiting(true);
    }, message.length * typingInterval + readingPause);
    const closeTimer = window.setTimeout(() => {
      setOpen(false);
      window.dispatchEvent(new Event("portfolio:intro-finished"));
    }, message.length * typingInterval + readingPause + exitDuration);
    const onPreferenceChange = () => { if (preference.matches) finish(); };
    preference.addEventListener("change", onPreferenceChange);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(exitTimer);
      window.clearTimeout(closeTimer);
      preference.removeEventListener("change", onPreferenceChange);
      siblings.forEach(({ element, wasInert }) => { element.inert = wasInert; });
      document.body.style.overflow = previousOverflow;
      if (previousFocus && previousFocus !== document.body && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className={`opening-screen${exiting ? " opening-screen--exit" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Apresentação de Wellington Lima"
      onKeyDown={(event) => {
        if (event.key === "Escape") finish();
        if (event.key === "Tab") { event.preventDefault(); skipRef.current?.focus(); }
      }}
    >
      <div className="opening-content">
        <span className="opening-mark" aria-hidden="true">w.</span>
        <p className="opening-message" aria-label={message}>
          <span aria-hidden="true">{message.slice(0, length)}<span className="opening-caret" /></span>
        </p>
      </div>
      <button ref={skipRef} type="button" className="opening-skip" onClick={finish}>
        Pular apresentação <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
