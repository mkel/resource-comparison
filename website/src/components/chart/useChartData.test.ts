import { describe, it, expect } from 'vitest'
import { useChartData } from './useChartData'
import { renderHook } from '@testing-library/react'
import type { FinalResult, Activity } from '@/types'

const ACTIVITIES: Activity[] = [
  {
    activity_id: 'act_a',
    activity_label: 'Activity A',
    activity_category: 'llm_chat',
    activity_description: '',
    functional_unit: '1 hour',
    baseline_or_variant: 'baseline',
    parent_activity_id: '',
    domain: 'digital',
    duration_seconds: null,
    storage_duration_days: null,
    network_condition: '',
    model_family: '',
    resolution: '',
    distance_km: null,
    notes: '',
  },
  {
    activity_id: 'act_b',
    activity_label: 'Activity B',
    activity_category: 'transport',
    activity_description: '',
    functional_unit: '1 trip',
    baseline_or_variant: 'baseline',
    parent_activity_id: '',
    domain: 'physical',
    duration_seconds: null,
    storage_duration_days: null,
    network_condition: '',
    model_family: '',
    resolution: '',
    distance_km: null,
    notes: '',
  },
]

const RESULTS: FinalResult[] = [
  { activity_id: 'act_a', metric: 'co2e_g', low: 1, central: 5, high: 10, unit: 'g_co2e', confidence: 'medium' },
  { activity_id: 'act_b', metric: 'co2e_g', low: 10, central: 50, high: 100, unit: 'g_co2e', confidence: 'low' },
  { activity_id: 'act_a', metric: 'energy_wh', low: 2, central: 8, high: 20, unit: 'Wh', confidence: 'high' },
]

describe('useChartData', () => {
  it('returns data points for the active metric only', () => {
    const { result } = renderHook(() =>
      useChartData({
        results: RESULTS,
        activities: ACTIVITIES,
        visibleActivityIds: ['act_a', 'act_b'],
        activeMetric: 'co2e_g',
      })
    )
    expect(result.current).toHaveLength(2)
    expect(result.current.every((d) => d.central > 0)).toBe(true)
  })

  it('filters to visible activity IDs', () => {
    const { result } = renderHook(() =>
      useChartData({
        results: RESULTS,
        activities: ACTIVITIES,
        visibleActivityIds: ['act_a'],
        activeMetric: 'co2e_g',
      })
    )
    expect(result.current).toHaveLength(1)
    expect(result.current[0].activity_id).toBe('act_a')
  })

  it('computes errorLow and errorHigh correctly', () => {
    const { result } = renderHook(() =>
      useChartData({
        results: RESULTS,
        activities: ACTIVITIES,
        visibleActivityIds: ['act_a'],
        activeMetric: 'co2e_g',
      })
    )
    const point = result.current[0]
    expect(point.errorLow).toBeCloseTo(point.central - point.low)
    expect(point.errorHigh).toBeCloseTo(point.high - point.central)
  })

  it('sorts by central value descending', () => {
    const { result } = renderHook(() =>
      useChartData({
        results: RESULTS,
        activities: ACTIVITIES,
        visibleActivityIds: ['act_a', 'act_b'],
        activeMetric: 'co2e_g',
      })
    )
    const centrals = result.current.map((d) => d.central)
    expect(centrals[0]).toBeGreaterThanOrEqual(centrals[1])
  })

  it('returns empty array when no visible activities match', () => {
    const { result } = renderHook(() =>
      useChartData({
        results: RESULTS,
        activities: ACTIVITIES,
        visibleActivityIds: [],
        activeMetric: 'co2e_g',
      })
    )
    expect(result.current).toHaveLength(0)
  })

  it('switches correctly when metric changes', () => {
    const { result, rerender } = renderHook(
      ({ metric }: { metric: 'co2e_g' | 'energy_wh' }) =>
        useChartData({
          results: RESULTS,
          activities: ACTIVITIES,
          visibleActivityIds: ['act_a', 'act_b'],
          activeMetric: metric,
        }),
      { initialProps: { metric: 'co2e_g' as 'co2e_g' | 'energy_wh' } }
    )
    expect(result.current).toHaveLength(2)

    rerender({ metric: 'energy_wh' as const })
    // Only act_a has energy_wh data
    expect(result.current).toHaveLength(1)
    expect(result.current[0].unit).toBe('Wh')
  })
})
