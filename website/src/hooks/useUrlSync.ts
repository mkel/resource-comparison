import { useEffect, useRef } from 'react'
import { useAppStore } from '@/store/app-store'
import type { Metric, ActiveView, ActivityCategory } from '@/types'

interface UrlOverrides {
  metric?: Metric
  view?: ActiveView
  logScale?: boolean
  cats?: string[]
  hidden?: string[]
}

const VALID_METRICS: Metric[] = ['co2e_g', 'energy_wh', 'water_l']
const VALID_VIEWS: ActiveView[] = ['chart', 'explorer', 'about']

export function parseUrlParams(search: string): UrlOverrides {
  const params = new URLSearchParams(search)
  const overrides: UrlOverrides = {}

  const metric = params.get('metric')
  if (metric && (VALID_METRICS as string[]).includes(metric)) {
    overrides.metric = metric as Metric
  }

  const view = params.get('view')
  if (view && (VALID_VIEWS as string[]).includes(view)) {
    overrides.view = view as ActiveView
  }

  if (params.has('log')) {
    overrides.logScale = params.get('log') === '1'
  }

  // An empty `cats` is meaningful: the visitor switched every category off
  const cats = params.get('cats')
  if (cats !== null) {
    overrides.cats = cats.split(',').filter(Boolean)
  }

  const hidden = params.get('hidden')
  if (hidden) {
    overrides.hidden = hidden.split(',').filter(Boolean)
  }

  return overrides
}

export function buildSearchString(
  metric: Metric,
  view: ActiveView,
  logScale: boolean,
  selectedCategories: Set<ActivityCategory>,
  deselectedActivityIds: Set<string>,
  allCategories: Set<ActivityCategory>
): string {
  const params = new URLSearchParams()

  if (metric !== 'co2e_g') params.set('metric', metric)
  if (view !== 'chart') params.set('view', view)
  if (logScale) params.set('log', '1')

  const allSelected =
    selectedCategories.size === allCategories.size &&
    [...selectedCategories].every((c) => allCategories.has(c))
  if (!allSelected) {
    params.set('cats', [...selectedCategories].sort().join(','))
  }

  if (deselectedActivityIds.size > 0) {
    params.set('hidden', [...deselectedActivityIds].sort().join(','))
  }

  const str = params.toString()
  return str ? `?${str}` : ''
}

export function useUrlSync(): void {
  const loadingState = useAppStore((s) => s.loadingState)
  const applyUrlOverrides = useAppStore((s) => s.applyUrlOverrides)
  const data = useAppStore((s) => s.data)
  const activeMetric = useAppStore((s) => s.activeMetric)
  const activeView = useAppStore((s) => s.activeView)
  const logScale = useAppStore((s) => s.logScale)
  const selectedCategories = useAppStore((s) => s.selectedCategories)
  const deselectedActivityIds = useAppStore((s) => s.deselectedActivityIds)

  const pendingRef = useRef<UrlOverrides | null>(null)
  const appliedRef = useRef(false)

  // Parse URL params once on mount
  useEffect(() => {
    const parsed = parseUrlParams(window.location.search)
    if (Object.keys(parsed).length > 0) {
      pendingRef.current = parsed
    }
  }, [])

  // Apply URL overrides once after data loads
  useEffect(() => {
    if (loadingState === 'success' && !appliedRef.current) {
      appliedRef.current = true
      if (pendingRef.current) {
        applyUrlOverrides(pendingRef.current)
      }
    }
  }, [loadingState, applyUrlOverrides])

  // Sync filter state to URL after data is loaded
  useEffect(() => {
    if (loadingState !== 'success' || !data) return
    const allCategories = new Set(data.activities.map((a) => a.activity_category))
    const search = buildSearchString(
      activeMetric,
      activeView,
      logScale,
      selectedCategories,
      deselectedActivityIds,
      allCategories
    )
    window.history.replaceState(null, '', search || window.location.pathname)
  }, [loadingState, data, activeMetric, activeView, logScale, selectedCategories, deselectedActivityIds])
}
