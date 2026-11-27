"use client";

import { useEffect, useRef, useState } from "react";

type NetEffect = { destroy: () => void };

export function NetBackground() {
  const backgroundRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let effect: NetEffect | undefined;
    let cancelled = false;
    let generation = 0;

    async function start() {
      if (paused || preference.matches || !backgroundRef.current) return;
      const currentGeneration = ++generation;
      try {
        const [THREE, net] = await Promise.all([
          import("three"),
          import("vanta/dist/vanta.net.min"),
        ]);
        if (cancelled || currentGeneration !== generation || preference.matches || !backgroundRef.current) return;
        effect = net.default({
          el: backgroundRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          color: 0x39885b,
          backgroundColor: 0xf7fcf8,
          points: 9,
          maxDistance: 21,
          spacing: 17,
          showDots: true,
          scale: 1,
          scaleMobile: 1,
        });
        setAvailable(true);
      } catch {
        if (!cancelled && currentGeneration === generation) setAvailable(false);
      }
    }

    function onPreferenceChange() {
      if (preference.matches) {
        generation++;
        effect?.destroy();
        effect = undefined;
        setAvailable(false);
      } else {
        void start();
      }
    }

    void start();
    preference.addEventListener("change", onPreferenceChange);
    return () => {
      cancelled = true;
      preference.removeEventListener("change", onPreferenceChange);
      effect?.destroy();
    };
  }, [paused]);

  return <div>
    <div ref={backgroundRef} className="site-background" aria-hidden="true" />
    {(available || paused) && <button className="background-toggle" type="button" onClick={() => setPaused(!paused)}>
      {paused ? "Retomar animação" : "Pausar animação"}
    </button>}
  </div>;
}
