"use client"

import type { ReactNode } from "react"
import * as m from "motion/react-m"

import { cn } from "@/lib/utils"

type ScrollStaggerProps = {
  children: ReactNode
  className?: string
  delay?: number
  stagger?: number
  once?: boolean
  amount?: number
}

type ScrollStaggerItemProps = {
  children: ReactNode
  className?: string
  distance?: number
}

export function ScrollStagger({
  children,
  className,
  delay = 0,
  stagger = 0.09,
  once = true,
  amount = 0.1,
}: ScrollStaggerProps) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once,
        amount,
        margin: "0px 0px -60px",
      }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </m.div>
  )
}

export function ScrollStaggerItem({
  children,
  className,
  distance = 28,
}: ScrollStaggerItemProps) {
  return (
    <m.div
      variants={{
        hidden: {
          opacity: 0,
          y: distance,
          filter: "blur(5px)",
        },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: {
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </m.div>
  )
}