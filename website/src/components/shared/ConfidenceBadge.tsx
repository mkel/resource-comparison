import type { Confidence } from '@/types'
import { cn } from '@/lib/utils'

const CONFIDENCE_CONFIG: Record<
  Confidence,
  { label: string; className: string }
> = {
  very_low: {
    label: 'Very low confidence',
    className: 'bg-red-100 text-red-800 border-red-200',
  },
  low: {
    label: 'Low confidence',
    className: 'bg-orange-100 text-orange-800 border-orange-200',
  },
  medium: {
    label: 'Medium confidence',
    className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  },
  high: {
    label: 'High confidence',
    className: 'bg-green-100 text-green-800 border-green-200',
  },
}

interface ConfidenceBadgeProps {
  confidence: Confidence
  className?: string
}

export function ConfidenceBadge({ confidence, className }: ConfidenceBadgeProps) {
  const config = CONFIDENCE_CONFIG[confidence]
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  )
}
