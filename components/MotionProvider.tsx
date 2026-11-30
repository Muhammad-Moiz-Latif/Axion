"use client"

import { LazyMotion } from "framer-motion"
import type { ReactNode } from "react"

// Loaded on demand so the animation engine stays out of the initial bundle.
// domMax is required because the app uses shared-layout (layoutId) animations.
const loadFeatures = () =>
  import("./motion-features").then((mod) => mod.default)

export default function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={loadFeatures}>{children}</LazyMotion>
}
