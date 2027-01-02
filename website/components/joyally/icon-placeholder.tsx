"use client"

import {
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Circle,
  Minus,
  Plus,
  X,
} from "lucide-react"

type Props = React.SVGProps<SVGSVGElement> & {
  lucide?: string
  tabler?: string
  hugeicons?: string
  phosphor?: string
  remixicon?: string
}

export function IconPlaceholder({ lucide, className, ...props }: Props) {
  const Icon =
    lucide === "CheckIcon" ? Check
      : lucide === "ChevronDownIcon" ? ChevronDown
        : lucide === "ChevronRightIcon" ? ChevronRight
          : lucide === "ChevronUpIcon" ? ChevronUp
            : lucide === "MinusIcon" ? Minus
              : lucide === "PlusIcon" ? Plus
                : lucide === "XIcon" ? X
                  : Circle
  return <Icon className={className} {...props} />
}
