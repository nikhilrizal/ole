"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { BrandWordmark } from "@/components/brand-wordmark";

const greeting = "Welcome to";
const wordmark = "OLE SIKKIM";
const characterCount = greeting.length;

function TypedLine({ text, count, typing }: { text: string; count: number; typing: boolean }) {
  return (
    <>
      <span className="invisible">{text}</span>
      <span className="absolute start-0 top-0 whitespace-pre">
        {text.slice(0, count)}
        {typing && <span className="ml-px inline-block h-[0.85em] w-0.5 bg-brand" />}
      </span>
    </>
  );
}

export function LoginWelcome() {
  const reduceMotion = useReducedMotion();
  const [typedCharacters, setTypedCharacters] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    const animation = animate(0, characterCount, {
      delay: 0.12,
      duration: 1.0,
      ease: "linear",
      onUpdate: (progress) => setTypedCharacters(Math.floor(progress)),
      onComplete: () => setTypedCharacters(characterCount),
    });

    return () => animation.stop();
  }, [reduceMotion]);

  const complete = typedCharacters === characterCount;

  return (
    <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight" aria-label={`${greeting} ${wordmark}`}>
      <span aria-hidden="true" className="auth-welcome-static hidden motion-reduce:block">
        {greeting}
        <span className="mt-1 block">
          <span className="inline-block border-b-2 border-brand pb-1">
            <BrandWordmark decorative className="h-7 w-auto" />
          </span>
        </span>
      </span>
      <span aria-hidden="true" className="auth-welcome-animated block motion-reduce:hidden">
        <span className="relative inline-block">
          <TypedLine text={greeting} count={typedCharacters} typing={typedCharacters < greeting.length} />
        </span>
        <span className="mt-1 block">
          <span className="relative inline-block pb-1">
            <motion.span
              className="block"
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: complete ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <BrandWordmark decorative className="h-7 w-auto" />
            </motion.span>
            <motion.span
              className="absolute inset-x-0 bottom-0 h-0.5 origin-left rounded-pill bg-brand"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: complete ? 1 : 0 }}
              transition={{ delay: 0.15, duration: 0.85, ease: "easeInOut" }}
            />
          </span>
        </span>
      </span>
      <noscript>
        <style>{".auth-welcome-static{display:block}.auth-welcome-animated{display:none}"}</style>
      </noscript>
    </h1>
  );
}
