import type { ExpandedSection } from "../types/view";

export const REVEAL_VARIANTS = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export const CONTENT_TRANSITION = {
  duration: 0.28,
  ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
};

export const BOOT_REVEAL = {
  duration: 0.42,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
};

/**
 * Pocket pop — one timeline:
 * hold (white) → device spring → world reveal (scrim + LCD + grid) mid-pop → settle.
 */
export const BOOT_POCKET_POP = {
  deviceScaleFrom: 0.68,
  deviceHold: 0.5,
  deviceOpacityDuration: 0.55,
  deviceScale: {
    duration: 1.2,
    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  },
  /** Scrim, LCD layer, and grid share this reveal (seconds from entrance mount). */
  worldRevealDelay: 0.72,
  worldRevealDuration: 1.15,
  worldRevealEase: [0.25, 1, 0.4, 1] as [number, number, number, number],
};

export function getBootWorldRevealTransition() {
  return {
    delay: BOOT_POCKET_POP.worldRevealDelay,
    duration: BOOT_POCKET_POP.worldRevealDuration,
    ease: BOOT_POCKET_POP.worldRevealEase,
  };
}

export const ZOOM_TRANSITION = {
  duration: 0.88,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
};

export const DEVICE_FADE = {
  duration: 0.2,
  ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
};

export const EXPANDED_SECTIONS: { id: ExpandedSection; label: string }[] = [
  { id: "about", label: "about" },
  { id: "work", label: "work" },
];
