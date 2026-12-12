"use client";

import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useMotionPaused } from "@/lib/motionPause";
import { GlassPlane } from "./components/GlassPlane";
import styles from "./styles.module.scss";

// Bots and old GPUs often lack WebGL2 (three needs it); without it the Canvas throws and crashes the page.
const hasWebGL2 = (() => {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
})();

export function RibbedGlass() {
  const reduce = useReducedMotion() ?? false;
  const [paused] = useMotionPaused();
  // Still frame when the visitor prefers reduced motion or paused it
  const still = reduce || paused;
  if (!hasWebGL2) return null;
  return (
    <Canvas
      className={styles.canvas}
      aria-hidden="true"
      dpr={[1, 1.75]}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : "always"}
    >
      <GlassPlane animate={!still} />
    </Canvas>
  );
}
