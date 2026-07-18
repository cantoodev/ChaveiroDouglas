import type { LucideIcon } from "lucide-react"
import {
  CarFront,
  DoorOpen,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  RefreshCw,
} from "lucide-react"

import type { ServiceIconName } from "@/data/services"
import { cn } from "@/lib/utils"

const icons: Record<ServiceIconName, LucideIcon> = {
  door: DoorOpen,
  car: CarFront,
  code: Fingerprint,
  lock: LockKeyhole,
  key: KeyRound,
  refresh: RefreshCw,
}

type ServiceIconProps = {
  name: ServiceIconName
  className?: string
}

export function ServiceIcon({
  name,
  className,
}: ServiceIconProps) {
  const Icon = icons[name]

  return <Icon className={cn("size-5", className)} />
}