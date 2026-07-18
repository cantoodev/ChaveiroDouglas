import type { LucideIcon } from "lucide-react"
import {
  CarFront,
  CircleDollarSign,
  KeyRound,
  RadioTower,
} from "lucide-react"

import type { BlogPostIconName } from "@/data/blog-posts"
import { cn } from "@/lib/utils"

const icons: Record<BlogPostIconName, LucideIcon> = {
  price: CircleDollarSign,
  "broken-key": KeyRound,
  car: CarFront,
  "coded-key": RadioTower,
}

type BlogIconProps = {
  name: BlogPostIconName
  className?: string
}

export function BlogIcon({
  name,
  className,
}: BlogIconProps) {
  const Icon = icons[name]

  return <Icon className={cn("size-5", className)} />
}