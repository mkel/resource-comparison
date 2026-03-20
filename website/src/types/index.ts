export type Metric = 'co2e_g' | 'energy_wh' | 'water_l'

export type Confidence = 'very_low' | 'low' | 'medium' | 'high'

export type ActivityCategory =
  | 'llm_chat'
  | 'image_generation'
  | 'video_generation'
  | 'social_media'
  | 'transport'
  | 'streaming'
  | 'food'
  | 'gaming'

export type ActiveView = 'chart' | 'explorer' | 'docs'

export type LoadingState = 'idle' | 'loading' | 'success' | 'error'

export interface FinalResult {
  activity_id: string
  metric: Metric
  low: number
  central: number
  high: number
  unit: string
  confidence: Confidence
}

export interface Activity {
  activity_id: string
  activity_label: string
  activity_category: ActivityCategory
  activity_description: string
  functional_unit: string
  baseline_or_variant: string
  parent_activity_id: string
  domain: string
  duration_seconds: number | null
  storage_duration_days: number | null
  network_condition: string
  model_family: string
  resolution: string
  distance_km: number | null
  notes: string
}

export interface SourceDatum {
  source_value_id: string
  activity_id: string
  parameter_name: string
  value_numeric: number | null
  unit_original: string
  source_title: string
  source_author: string
  source_year: number | null
  source_locator: string
  extracted_text: string
  quality_tier: string
  used_in_analysis: boolean
  notes: string
}

export interface Assumption {
  assumption_id: string
  activity_id: string
  assumption_name: string
  assumption_value: string
  unit: string
  rationale: string
  based_on_source_value_ids: string
  uncertainty_impact: string
  notes: string
}

export interface AppData {
  results: FinalResult[]
  activities: Activity[]
  sources: SourceDatum[]
  assumptions: Assumption[]
  scopeDoc: string
}

export interface ChartDataPoint {
  activity_id: string
  label: string
  central: number
  low: number
  high: number
  errorLow: number
  errorHigh: number
  category: ActivityCategory
  confidence: Confidence
  unit: string
}

export interface DataLoadError {
  message: string
  cause?: unknown
}
