"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const exitEase = [0.45, 0, 0.55, 1] as const;
const sessionKey = "ole.home-intro-played";
let playedInPage = false;

export function HomeIntro() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    if (playedInPage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      try {
        if (window.sessionStorage.getItem(sessionKey)) return;
        window.sessionStorage.setItem(sessionKey, "1");
      } catch {
        // The in-memory flag still prevents replays during navigation.
      }

      playedInPage = true;
      setShowIntro(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!showIntro) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="home-intro pointer-events-none fixed inset-0 z-[60] hidden overflow-hidden bg-page/30 backdrop-blur-md motion-safe:block"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, transitionEnd: { visibility: "hidden" } }}
      transition={{ delay: 1.15, duration: 0.85, ease: exitEase }}
    >
      <Image
        src="/brand/mascot-loading.gif"
        alt=""
        fill
        unoptimized
        loading="eager"
        className="object-contain"
      />
    </motion.div>
  );
}
