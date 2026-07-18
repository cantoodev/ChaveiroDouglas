"use client"

import type { ReactNode } from "react"
import {
  domAnimation,
  LazyMotion,
  MotionConfig,
} from "motion/react"

type MotionProviderProps = {
  children: ReactNode
}

export function MotionProvider({
  children,
}: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  )
}