import { useEffect, useState } from "react";
import { BOOT_REVEAL } from "../constants/motion";
import { preloadAppAssets } from "../lib/preload-assets";

export type BootPhase = "loading" | "ready";

export function useBootSequence(prefersReducedMotion: boolean) {
  const [phase, setPhase] = useState<BootPhase>("loading");

  useEffect(() => {
    let cancelled = false;

    void preloadAppAssets().then(() => {
      if (!cancelled) {
        setPhase("ready");
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    isBooting: phase === "loading",
    revealTransition: prefersReducedMotion ? { duration: 0 } : BOOT_REVEAL,
  };
}