"use client"

import type { ReactNode } from "react"
import * as m from "motion/react-m"

import { cn } from "@/lib/utils"

type RevealDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "none"

type ScrollRevealProps = {
  children: ReactNode
  className?: string
  direction?: RevealDirection
  distance?: number
  delay?: number
  duration?: number
  once?: boolean
  amount?: number
}

function getInitialPosition(
  direction: RevealDirection,
  distance: number
) {
  switch (direction) {
    case "down":
      return {
        x: 0,
        y: -distance,
      }

    case "left":
      return {
        x: distance,
        y: 0,
      }

    case "right":
      return {
        x: -distance,
        y: 0,
      }

    case "none":
      return {
        x: 0,
        y: 0,
      }

    case "up":
    default:
      return {
        x: 0,
        y: distance,
      }
  }
}

export function ScrollReveal({
  children,
  className,
  direction = "up",
  distance = 32,
  delay = 0,
  duration = 0.7,
  once = true,
  amount = 0.15,
}: ScrollRevealProps) {
  const initialPosition = getInitialPosition(
    direction,
    distance
  )

  return (
    <m.div
      initial={{
        opacity: 0,
        filter: "blur(6px)",
        ...initialPosition,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{
        once,
        amount,
        margin: "0px 0px -60px",
      }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </m.div>
  )
}