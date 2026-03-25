import { describe, it, expect, beforeEach } from 'vitest'
import { useAppStore } from './app-store'

function resetStore() {
  useAppStore.setState({
    data: null,
    loadingState: 'idle',
    loadError: null,
    activeMetric: 'co2e_g',
    selectedCategories: new Set([
      'llm_chat',
      'image_generation',
      'video_generation',
      'social_media',
      'transport',
      'streaming',
      'food',
      'gaming',
    ]),
    deselectedActivityIds: new Set(),
    logScale: false,
    selectedActivityId: null,
    activeView: 'chart',
    searchQuery: '',
    visibleActivityIds: [],
  })
}

const MOCK_DATA = {
  results: [],
  sources: [],
  assumptions: [],
  scopeDoc: '',
  reportDoc: '',
  crossCheckAnalysisDoc: '',
  crossCheckResponseDoc: '',
  activities: [
    {
      activity_id: 'llm_light',
      activity_label: 'LLM Light',
      activity_category: 'llm_chat' as const,
      activity_description: '',
      functional_unit: '',
      baseline_or_variant: '',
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
      activity_id: 'drive_car',
      activity_label: 'Drive car',
      activity_category: 'transport' as const,
      activity_description: '',
      functional_unit: '',
      baseline_or_variant: '',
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
  ],
}

describe('useAppStore', () => {
  beforeEach(() => {
    resetStore()
  })

  it('has correct initial state', () => {
    const state = useAppStore.getState()
    expect(state.activeMetric).toBe('co2e_g')
    expect(state.selectedCategories.size).toBe(8)
    expect(state.deselectedActivityIds.size).toBe(0)
    expect(state.logScale).toBe(false)
    expect(state.activeView).toBe('chart')
  })

  it('setActiveMetric updates metric', () => {
    useAppStore.getState().setActiveMetric('energy_wh')
    expect(useAppStore.getState().activeMetric).toBe('energy_wh')
  })

  it('toggleLogScale flips log scale', () => {
    expect(useAppStore.getState().logScale).toBe(false)
    useAppStore.getState().toggleLogScale()
    expect(useAppStore.getState().logScale).toBe(true)
    useAppStore.getState().toggleLogScale()
    expect(useAppStore.getState().logScale).toBe(false)
  })

  it('setActiveView updates active view', () => {
    useAppStore.getState().setActiveView('about')
    expect(useAppStore.getState().activeView).toBe('about')
  })

  it('setSearchQuery updates search query', () => {
    useAppStore.getState().setSearchQuery('IEA')
    expect(useAppStore.getState().searchQuery).toBe('IEA')
  })

  it('setSelectedActivity updates selected activity', () => {
    useAppStore.getState().setSelectedActivity('llm_light')
    expect(useAppStore.getState().selectedActivityId).toBe('llm_light')
    useAppStore.getState().setSelectedActivity(null)
    expect(useAppStore.getState().selectedActivityId).toBeNull()
  })

  it('toggleCategory removes and re-adds category', () => {
    useAppStore.setState({ data: MOCK_DATA })

    useAppStore.getState().toggleCategory('llm_chat')
    expect(useAppStore.getState().selectedCategories.has('llm_chat')).toBe(false)

    useAppStore.getState().toggleCategory('llm_chat')
    expect(useAppStore.getState().selectedCategories.has('llm_chat')).toBe(true)
  })

  it('toggleCategory affects visibleActivityIds', () => {
    useAppStore.setState({ data: MOCK_DATA })

    // Start: both activities visible
    useAppStore.getState().selectAllActivities()
    // Re-init visible IDs by toggling all cats on
    useAppStore.getState().toggleCategory('llm_chat')
    useAppStore.getState().toggleCategory('llm_chat') // back on

    // Deselect transport category — drive_car should disappear
    useAppStore.getState().toggleCategory('transport')
    const visible = useAppStore.getState().visibleActivityIds
    expect(visible).not.toContain('drive_car')
    expect(visible).toContain('llm_light')
  })

  it('toggleActivity deselects and reselects an activity', () => {
    useAppStore.setState({ data: MOCK_DATA })
    // Initialize visible IDs
    useAppStore.getState().selectAllActivities()

    useAppStore.getState().toggleActivity('llm_light')
    expect(useAppStore.getState().deselectedActivityIds.has('llm_light')).toBe(true)
    expect(useAppStore.getState().visibleActivityIds).not.toContain('llm_light')

    useAppStore.getState().toggleActivity('llm_light')
    expect(useAppStore.getState().deselectedActivityIds.has('llm_light')).toBe(false)
    expect(useAppStore.getState().visibleActivityIds).toContain('llm_light')
  })

  it('selectAllActivities clears deselectedActivityIds', () => {
    useAppStore.setState({
      data: MOCK_DATA,
      deselectedActivityIds: new Set(['llm_light', 'drive_car']),
    })
    useAppStore.getState().selectAllActivities()
    expect(useAppStore.getState().deselectedActivityIds.size).toBe(0)
  })

  it('deselectAllActivities deselects everything', () => {
    useAppStore.setState({ data: MOCK_DATA })
    useAppStore.getState().deselectAllActivities()
    expect(useAppStore.getState().visibleActivityIds).toHaveLength(0)
    expect(useAppStore.getState().deselectedActivityIds.size).toBe(2)
  })
})
