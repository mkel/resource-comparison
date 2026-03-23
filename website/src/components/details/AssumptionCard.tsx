import type { Assumption } from '@/types'
import { cn } from '@/lib/utils'

const IMPACT_CONFIG: Record<string, { label: string; className: string }> = {
  low: { label: 'Low uncertainty', className: 'bg-green-100 text-green-800 border-green-200' },
  medium: { label: 'Medium uncertainty', className: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  high: { label: 'High uncertainty', className: 'bg-red-100 text-red-800 border-red-200' },
}

interface AssumptionCardProps {
  assumption: Assumption
  isShared?: boolean
}

export function AssumptionCard({ assumption, isShared }: AssumptionCardProps) {
  const impactConfig = IMPACT_CONFIG[assumption.uncertainty_impact?.toLowerCase()] ?? null

  return (
    <div className="rounded-md border bg-muted/30 p-3 text-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <p className="font-medium">{assumption.assumption_name}</p>
          {isShared && (
            <span className="shrink-0 rounded-full border border-slate-300 bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
              Shared
            </span>
          )}
        </div>
        {impactConfig && (
          <span
            className={cn(
              'shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold',
              impactConfig.className
            )}
          >
            {impactConfig.label}
          </span>
        )}
      </div>
      <p className="mt-1 font-mono text-xs text-muted-foreground">
        {assumption.assumption_value}
        {assumption.unit ? ` ${assumption.unit}` : ''}
      </p>
      {assumption.rationale && (
        <p className="mt-2 text-xs text-muted-foreground">{assumption.rationale}</p>
      )}
    </div>
  )
}
