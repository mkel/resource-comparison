import { useAppStore } from '@/store/app-store'
import { FilterPanel } from '@/components/filters/FilterPanel'
import { ChartControls } from '@/components/chart/ChartControls'
import { ComparisonChart } from '@/components/chart/ComparisonChart'
import { useChartData } from '@/components/chart/useChartData'
import { ActivityDetailPanel } from '@/components/details/ActivityDetailPanel'
import { DataExplorer } from '@/components/explorer/DataExplorer'
import { AboutViewer } from '@/components/docs/AboutViewer'

export function AppLayout() {
  const data = useAppStore((s) => s.data)
  const activeView = useAppStore((s) => s.activeView)
  const activeMetric = useAppStore((s) => s.activeMetric)
  const visibleActivityIds = useAppStore((s) => s.visibleActivityIds)

  const chartData = useChartData({
    results: data?.results ?? [],
    activities: data?.activities ?? [],
    visibleActivityIds,
    activeMetric,
  })

  if (activeView === 'explorer') {
    return (
      <main className="mx-auto max-w-screen-xl px-4 py-6">
        <DataExplorer />
      </main>
    )
  }

  if (activeView === 'about') {
    return (
      <main className="mx-auto max-w-screen-xl px-4 py-6">
        <AboutViewer />
      </main>
    )
  }

  // Chart view
  return (
    <main className="w-full px-2 py-6">
      {/* Title + filter button row */}
      <div className="mb-3 px-2 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold leading-tight">Estimated resource use by activity</p>
          <p className="text-xs text-muted-foreground">
            Bars show the central estimate · lines show the uncertainty range (low–high)
          </p>
        </div>
        <FilterPanel />
      </div>

      {/* Chart area — full width */}
      <div className="min-w-0 space-y-4">
        <div className="px-2">
          <ChartControls />
        </div>
        <div className="overflow-y-auto">
          <ComparisonChart data={chartData} />
        </div>
      </div>

      {/* Activity detail side panel */}
      <ActivityDetailPanel />
    </main>
  )
}
