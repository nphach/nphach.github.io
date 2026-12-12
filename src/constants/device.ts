export const DEVICE_ASPECT = 624 / 731;

export const BUTTON_ART_SOURCES = ["left", "middle", "right"] as const;

export const DEVICE_SHELL_IMAGE_PATHS = {
  base: "/assets/base/base.svg",
  header: "/assets/base/header.svg",
} as const;

export const DEVICE_IMAGE_URLS = [
  DEVICE_SHELL_IMAGE_PATHS.base,
  DEVICE_SHELL_IMAGE_PATHS.header,
  ...BUTTON_ART_SOURCES.map((name) => `/assets/base/${name}.svg`),
] as const;
