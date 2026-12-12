import { useCallback, useEffect, useState } from "react";
import { BOOT_REVEAL } from "../constants/motion";
import { preloadAppAssets } from "../lib/preload-assets";

export type BootPhase = "loading" | "ready";

export function useBootSequence(prefersReducedMotion: boolean) {
  const [phase, setPhase] = useState<BootPhase>("loading");
  const [entranceComplete, setEntranceComplete] = useState(prefersReducedMotion);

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

  useEffect(() => {
    if (phase === "ready" && prefersReducedMotion) {
      setEntranceComplete(true);
    }
  }, [phase, prefersReducedMotion]);

  const completeEntrance = useCallback(() => {
    setEntranceComplete(true);
  }, []);

  const usePocketPop = phase === "ready" && !prefersReducedMotion;

  return {
    completeEntrance,
    entranceComplete,
    isBooting: phase === "loading",
    revealTransition: prefersReducedMotion ? { duration: 0 } : BOOT_REVEAL,
    usePocketPop,
  };
}