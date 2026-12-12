import { DEVICE_IMAGE_URLS } from "../constants/device";

const BOOT_PRELOAD_TIMEOUT_MS = 8_000;

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });
}

function waitForFonts(): Promise<void> {
  if (typeof document === "undefined" || !("fonts" in document)) {
    return Promise.resolve();
  }

  return document.fonts.ready.then(() => undefined);
}

export function preloadAppAssets(): Promise<void> {
  const assetsReady = Promise.all([
    ...DEVICE_IMAGE_URLS.map(preloadImage),
    waitForFonts(),
  ]);

  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, BOOT_PRELOAD_TIMEOUT_MS);
  });

  return Promise.race([assetsReady, timeout]).then(() => undefined);
}