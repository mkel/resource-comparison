import { create } from 'zustand'
import type { AppData, Metric, ActivityCategory, ActiveView, LoadingState } from '@/types'
import { loadAppData } from '@/lib/data-loader'
import { logger } from '@/lib/logger'

interface UrlOverrides {
  metric?: Metric
  view?: ActiveView
  logScale?: boolean
  cats?: string[]
  hidden?: string[]
}

interface AppState {
  data: AppData | null
  loadingState: LoadingState
  loadError: string | null
  activeMetric: Metric
  selectedCategories: Set<ActivityCategory>
  deselectedActivityIds: Set<string>
  logScale: boolean
  selectedActivityId: string | null
  activeView: ActiveView
  searchQuery: string

  // Derived
  visibleActivityIds: string[]

  // Actions
  loadData: () => Promise<void>
  applyUrlOverrides: (overrides: UrlOverrides) => void
  setActiveMetric: (metric: Metric) => void
  toggleCategory: (category: ActivityCategory) => void
  toggleActivity: (activityId: string) => void
  selectAllActivities: () => void
  deselectAllActivities: () => void
  toggleLogScale: () => void
  setSelectedActivity: (activityId: string | null) => void
  setActiveView: (view: ActiveView) => void
  setSearchQuery: (query: string) => void
}

function computeVisibleIds(
  data: AppData | null,
  selectedCategories: Set<ActivityCategory>,
  deselectedActivityIds: Set<string>
): string[] {
  if (!data) return []
  return data.activities
    .filter(
      (a) =>
        selectedCategories.has(a.activity_category) && !deselectedActivityIds.has(a.activity_id)
    )
    .map((a) => a.activity_id)
}

export const useAppStore = create<AppState>((set, get) => ({
  data: null,
  loadingState: 'idle',
  loadError: null,
  activeMetric: 'co2e_g',
  selectedCategories: new Set<ActivityCategory>(),
  deselectedActivityIds: new Set(),
  logScale: false,
  selectedActivityId: null,
  activeView: 'chart',
  searchQuery: '',
  visibleActivityIds: [],

  loadData: async () => {
    set({ loadingState: 'loading', loadError: null })
    try {
      const data = await loadAppData()
      const { deselectedActivityIds } = get()
      const allCategories = new Set(data.activities.map((a) => a.activity_category))
      const visibleActivityIds = computeVisibleIds(data, allCategories, deselectedActivityIds)
      set({ data, loadingState: 'success', selectedCategories: allCategories, visibleActivityIds })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error loading data'
      logger.error('Failed to load app data', err)
      set({ loadingState: 'error', loadError: message })
    }
  },

  applyUrlOverrides: (overrides) => {
    const { data, deselectedActivityIds } = get()
    if (!data) return
    const allCategories = new Set(data.activities.map((a) => a.activity_category))

    const selectedCategories = overrides.cats
      ? new Set(overrides.cats.filter((c) => allCategories.has(c)) as ActivityCategory[])
      : allCategories

    const deselected = overrides.hidden ? new Set(overrides.hidden) : deselectedActivityIds

    const updates: Partial<AppState> = {
      selectedCategories,
      deselectedActivityIds: deselected,
      visibleActivityIds: computeVisibleIds(data, selectedCategories, deselected),
    }
    if (overrides.metric !== undefined) updates.activeMetric = overrides.metric
    if (overrides.view !== undefined) updates.activeView = overrides.view
    if (overrides.logScale !== undefined) updates.logScale = overrides.logScale
    set(updates)
  },

  setActiveMetric: (metric) => set({ activeMetric: metric }),

  toggleCategory: (category) => {
    const { selectedCategories, data, deselectedActivityIds } = get()
    const next = new Set(selectedCategories)
    if (next.has(category)) {
      next.delete(category)
    } else {
      next.add(category)
    }
    set({
      selectedCategories: next,
      visibleActivityIds: computeVisibleIds(data, next, deselectedActivityIds),
    })
  },

  toggleActivity: (activityId) => {
    const { deselectedActivityIds, data, selectedCategories } = get()
    const next = new Set(deselectedActivityIds)
    if (next.has(activityId)) {
      next.delete(activityId)
    } else {
      next.add(activityId)
    }
    set({
      deselectedActivityIds: next,
      visibleActivityIds: computeVisibleIds(data, selectedCategories, next),
    })
  },

  selectAllActivities: () => {
    const { data, selectedCategories } = get()
    const empty = new Set<string>()
    set({
      deselectedActivityIds: empty,
      visibleActivityIds: computeVisibleIds(data, selectedCategories, empty),
    })
  },

  deselectAllActivities: () => {
    const { data } = get()
    const allIds = new Set((data?.activities ?? []).map((a) => a.activity_id))
    set({
      deselectedActivityIds: allIds,
      visibleActivityIds: [],
    })
  },

  toggleLogScale: () => set((s) => ({ logScale: !s.logScale })),

  setSelectedActivity: (activityId) => set({ selectedActivityId: activityId }),

  setActiveView: (view) => set({ activeView: view }),

  setSearchQuery: (query) => set({ searchQuery: query }),
}))
