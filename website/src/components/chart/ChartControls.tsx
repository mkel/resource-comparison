import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import type { Metric } from '@/types'

const METRICS: { value: Metric; label: string }[] = [
  { value: 'co2e_g', label: 'CO\u2082e (g)' },
  { value: 'energy_wh', label: 'Energy (Wh)' },
  { value: 'water_l', label: 'Water (L)' },
]

export function ChartControls() {
  const activeMetric = useAppStore((s) => s.activeMetric)
  const logScale = useAppStore((s) => s.logScale)
  const setActiveMetric = useAppStore((s) => s.setActiveMetric)
  const toggleLogScale = useAppStore((s) => s.toggleLogScale)

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div
        role="group"
        aria-label="Select metric"
        className="flex rounded-md border bg-muted p-1 gap-1"
      >
        {METRICS.map((m) => (
          <Button
            key={m.value}
            variant={activeMetric === m.value ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveMetric(m.value)}
            aria-pressed={activeMetric === m.value}
          >
            {m.label}
          </Button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Switch
          id="log-scale"
          checked={logScale}
          onCheckedChange={toggleLogScale}
          aria-label="Toggle log scale"
        />
        <Label htmlFor="log-scale" className="cursor-pointer text-sm">
          Log scale
        </Label>
      </div>
    </div>
  )
}
