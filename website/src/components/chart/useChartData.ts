import { useMemo } from 'react'
import type { ChartDataPoint, Metric, FinalResult, Activity } from '@/types'

interface UseChartDataOptions {
  results: FinalResult[]
  activities: Activity[]
  visibleActivityIds: string[]
  activeMetric: Metric
}

export function useChartData({
  results,
  activities,
  visibleActivityIds,
  activeMetric,
}: UseChartDataOptions): ChartDataPoint[] {
  return useMemo(() => {
    const visibleSet = new Set(visibleActivityIds)
    const activityMap = new Map(activities.map((a) => [a.activity_id, a]))

    const points: ChartDataPoint[] = []

    for (const result of results) {
      if (result.metric !== activeMetric) continue
      if (!visibleSet.has(result.activity_id)) continue

      const activity = activityMap.get(result.activity_id)
      if (!activity) continue

      points.push({
        activity_id: result.activity_id,
        label: activity.activity_label,
        central: result.central,
        low: result.low,
        high: result.high,
        errorLow: result.central - result.low,
        errorHigh: result.high - result.central,
        category: activity.activity_category,
        confidence: result.confidence,
        unit: result.unit,
      })
    }

    return points.sort((a, b) => b.central - a.central)
  }, [results, activities, visibleActivityIds, activeMetric])
}
