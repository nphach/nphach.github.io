import { AnimatePresence, motion } from "motion/react";
import {
  BUTTON_ART_SOURCES,
  DEVICE_SHELL_IMAGE_PATHS,
} from "../../constants/device";
import { BOOT_POCKET_POP } from "../../constants/motion";
import type { DeviceMetrics } from "../../types/device";
import type { View } from "../../types/view";
import { PhysicalButtons } from "./PhysicalButtons";

type TamagotchiDeviceProps = {
  bootEntranceActive?: boolean;
  contentTransition: { duration: number };
  deviceOpacity: number;
  deviceTransition: { duration: number } | { opacity: object };
  isExpanded: boolean;
  landingContentVisible: boolean;
  metrics: DeviceMetrics;
  view: View;
};

export function TamagotchiDevice({
  bootEntranceActive = false,
  contentTransition,
  deviceOpacity,
  deviceTransition,
  isExpanded,
  landingContentVisible,
  metrics,
  view,
}: TamagotchiDeviceProps) {
  return (
    <motion.div
      animate={{
        opacity: 1,
        scale: 1,
      }}
      className={`device${bootEntranceActive ? " device--bootEntrance" : ""}`}
      initial={
        bootEntranceActive
          ? { opacity: 0, scale: BOOT_POCKET_POP.deviceScaleFrom }
          : false
      }
      style={{
        ["--device-height" as string]: `${metrics.deviceHeight}px`,
        ["--device-width" as string]: `${metrics.deviceWidth}px`,
        height: metrics.deviceHeight,
        width: metrics.deviceWidth,
        x: "-50%",
        y: "-50%",
      }}
      transition={{
        opacity: {
          duration: bootEntranceActive ? BOOT_POCKET_POP.deviceOpacityDuration : 0,
          ease: BOOT_POCKET_POP.worldRevealEase,
          delay: bootEntranceActive ? BOOT_POCKET_POP.deviceHold : 0,
        },
        scale: bootEntranceActive
          ? { ...BOOT_POCKET_POP.deviceScale, delay: BOOT_POCKET_POP.deviceHold }
          : { duration: 0 },
      }}
    >
      <div aria-hidden="true" className="lcdScreenBezel" />

      <motion.div
        animate={{ opacity: deviceOpacity }}
        className="deviceShell"
        transition={deviceTransition}
      >
        <img className="deviceBase" src={DEVICE_SHELL_IMAGE_PATHS.base} alt="" />
        {BUTTON_ART_SOURCES.map((name) => (
          <img
            key={name}
            className="buttonArt"
            src={`/assets/base/${name}.svg`}
            alt=""
            aria-hidden="true"
          />
        ))}

        <img
          className="deviceHeader"
          src={DEVICE_SHELL_IMAGE_PATHS.header}
          alt="nikkiphach"
        />

        {view === "landing" && <PhysicalButtons />}

        <div aria-hidden="true" className="lcdScreenViewport">
          <AnimatePresence mode="wait">
            {landingContentVisible && !isExpanded && (
              <motion.div
                key="landing-ui"
                animate={{ opacity: 1 }}
                className="lcdLanding"
                exit={{ opacity: 0 }}
                initial={bootEntranceActive ? false : { opacity: 0 }}
                transition={
                  bootEntranceActive ? { duration: 0 } : contentTransition
                }
              >
                <span className="lcdEnterLabel">enter ›</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
