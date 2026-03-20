import { useAppStore } from '@/store/app-store'
import { FilterPanel } from '@/components/filters/FilterPanel'
import { ChartControls } from '@/components/chart/ChartControls'
import { ComparisonChart } from '@/components/chart/ComparisonChart'
import { useChartData } from '@/components/chart/useChartData'
import { ActivityDetailPanel } from '@/components/details/ActivityDetailPanel'
import { DataExplorer } from '@/components/explorer/DataExplorer'
import { DocsViewer } from '@/components/docs/DocsViewer'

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

  if (activeView === 'docs') {
    return (
      <main className="mx-auto max-w-screen-xl px-4 py-6">
        <DocsViewer />
      </main>
    )
  }

  // Chart view
  return (
    <main className="mx-auto flex max-w-screen-xl gap-6 px-4 py-6">
      {/* Desktop sidebar + mobile trigger (FilterPanel handles both) */}
      <FilterPanel />

      {/* Chart area */}
      <div className="flex-1 min-w-0 space-y-4">
        <ChartControls />
        <div className="overflow-y-auto">
          <ComparisonChart data={chartData} />
        </div>
      </div>

      {/* Activity detail side panel */}
      <ActivityDetailPanel />
    </main>
  )
}
