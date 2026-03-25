import Papa from 'papaparse'
import type {
  AppData,
  FinalResult,
  Activity,
  SourceDatum,
  Assumption,
  Metric,
  Confidence,
} from '@/types'
import { logger } from './logger'

const VALID_METRICS: Metric[] = ['co2e_g', 'energy_wh', 'water_l']
const VALID_CONFIDENCES: Confidence[] = ['very_low', 'low', 'medium', 'high']

export class DataLoadError extends Error {
  constructor(
    message: string,
    public readonly cause?: unknown
  ) {
    super(message)
    this.name = 'DataLoadError'
  }
}

function dataUrl(filename: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`
  return `${base}data/${filename}`
}

async function fetchCsv(filename: string): Promise<string> {
  const url = dataUrl(filename)
  let response: Response
  try {
    response = await fetch(url)
  } catch (err) {
    throw new DataLoadError(`Network error fetching ${filename}`, err)
  }
  if (!response.ok) {
    throw new DataLoadError(`HTTP ${response.status} fetching ${filename}`)
  }
  return response.text()
}

async function fetchMarkdown(filename: string): Promise<string> {
  const url = dataUrl(filename)
  let response: Response
  try {
    response = await fetch(url)
  } catch (err) {
    throw new DataLoadError(`Network error fetching ${filename}`, err)
  }
  if (!response.ok) {
    throw new DataLoadError(`HTTP ${response.status} fetching ${filename}`)
  }
  return response.text()
}

function parseCsv(csv: string, filename: string): Record<string, unknown>[] {
  const result = Papa.parse<Record<string, unknown>>(csv, {
    header: true,
    dynamicTyping: true,
    skipEmptyLines: true,
  })
  if (result.errors.length > 0) {
    logger.warn(`Parse warnings in ${filename}`, result.errors)
  }
  return result.data
}

function validateFinalResult(row: Record<string, unknown>, idx: number): FinalResult | null {
  const { activity_id, metric, low, central, high, unit, confidence } = row
  if (
    typeof activity_id !== 'string' ||
    !activity_id ||
    typeof metric !== 'string' ||
    !VALID_METRICS.includes(metric as Metric) ||
    typeof low !== 'number' ||
    typeof central !== 'number' ||
    typeof high !== 'number' ||
    typeof unit !== 'string' ||
    typeof confidence !== 'string' ||
    !VALID_CONFIDENCES.includes(confidence as Confidence)
  ) {
    logger.warn(`Skipping malformed final_results.csv row at index ${idx}`, row)
    return null
  }
  return { activity_id, metric: metric as Metric, low, central, high, unit, confidence: confidence as Confidence }
}

function validateActivity(row: Record<string, unknown>, idx: number): Activity | null {
  const { activity_id, activity_label, activity_category } = row
  if (
    typeof activity_id !== 'string' ||
    !activity_id ||
    typeof activity_label !== 'string' ||
    !activity_label ||
    typeof activity_category !== 'string' ||
    !activity_category
  ) {
    logger.warn(`Skipping malformed activities.csv row at index ${idx}`, row)
    return null
  }
  return {
    activity_id,
    activity_label,
    activity_category,
    activity_description: typeof row.activity_description === 'string' ? row.activity_description : '',
    functional_unit: typeof row.functional_unit === 'string' ? row.functional_unit : '',
    baseline_or_variant: typeof row.baseline_or_variant === 'string' ? row.baseline_or_variant : '',
    parent_activity_id: typeof row.parent_activity_id === 'string' ? row.parent_activity_id : '',
    domain: typeof row.domain === 'string' ? row.domain : '',
    duration_seconds: typeof row.duration_seconds === 'number' ? row.duration_seconds : null,
    storage_duration_days: typeof row.storage_duration_days === 'number' ? row.storage_duration_days : null,
    network_condition: typeof row.network_condition === 'string' ? row.network_condition : '',
    model_family: typeof row.model_family === 'string' ? row.model_family : '',
    resolution: typeof row.resolution === 'string' ? row.resolution : '',
    distance_km: typeof row.distance_km === 'number' ? row.distance_km : null,
    notes: typeof row.notes === 'string' ? row.notes : '',
  }
}

function validateSourceDatum(row: Record<string, unknown>, idx: number): SourceDatum | null {
  const { source_value_id } = row
  if (typeof source_value_id !== 'string' || !source_value_id) {
    logger.warn(`Skipping malformed source_data.csv row at index ${idx}`, row)
    return null
  }
  return {
    source_value_id,
    activity_id: typeof row.activity_id === 'string' ? row.activity_id : '',
    parameter_name: typeof row.parameter_name === 'string' ? row.parameter_name : '',
    value_numeric: typeof row.value_numeric === 'number' ? row.value_numeric : null,
    unit_original: typeof row.unit_original === 'string' ? row.unit_original : '',
    source_title: typeof row.source_title === 'string' ? row.source_title : '',
    source_author: typeof row.source_author === 'string' ? row.source_author : '',
    source_year: typeof row.source_year === 'number' ? row.source_year : null,
    source_locator: typeof row.source_locator === 'string' ? row.source_locator : '',
    extracted_text: typeof row.extracted_text === 'string' ? row.extracted_text : '',
    quality_tier: typeof row.quality_tier === 'string' ? row.quality_tier : '',
    used_in_analysis: row.used_in_analysis === true || row.used_in_analysis === 'true',
    notes: typeof row.notes === 'string' ? row.notes : '',
  }
}

function validateAssumption(row: Record<string, unknown>, idx: number): Assumption | null {
  const { assumption_id } = row
  if (typeof assumption_id !== 'string' || !assumption_id) {
    logger.warn(`Skipping malformed assumptions.csv row at index ${idx}`, row)
    return null
  }
  return {
    assumption_id,
    activity_id: typeof row.activity_id === 'string' ? row.activity_id : '',
    assumption_name: typeof row.assumption_name === 'string' ? row.assumption_name : '',
    assumption_value: typeof row.assumption_value !== 'undefined' ? String(row.assumption_value) : '',
    unit: typeof row.unit === 'string' ? row.unit : '',
    rationale: typeof row.rationale === 'string' ? row.rationale : '',
    based_on_source_value_ids:
      typeof row.based_on_source_value_ids === 'string' ? row.based_on_source_value_ids : '',
    uncertainty_impact: typeof row.uncertainty_impact === 'string' ? row.uncertainty_impact : '',
    notes: typeof row.notes === 'string' ? row.notes : '',
  }
}

export async function loadAppData(): Promise<AppData> {
  logger.info('Loading app data...')

  const [
    resultsCsv,
    activitiesCsv,
    sourcesCsv,
    assumptionsCsv,
    scopeDoc,
    reportDoc,
    crossCheckAnalysisDoc,
    crossCheckResponseDoc,
  ] = await Promise.all([
    fetchCsv('final_results.csv'),
    fetchCsv('activities.csv'),
    fetchCsv('source_data.csv'),
    fetchCsv('assumptions.csv'),
    fetchMarkdown('01_scope_and_assumptions.md'),
    fetchMarkdown('report.md'),
    fetchMarkdown('cross-check-analysis.md'),
    fetchMarkdown('cross-check-response.md'),
  ])

  const resultsRaw = parseCsv(resultsCsv, 'final_results.csv')
  const activitiesRaw = parseCsv(activitiesCsv, 'activities.csv')
  const sourcesRaw = parseCsv(sourcesCsv, 'source_data.csv')
  const assumptionsRaw = parseCsv(assumptionsCsv, 'assumptions.csv')

  const results = resultsRaw
    .map((row, i) => validateFinalResult(row, i))
    .filter((r): r is FinalResult => r !== null)

  const activities = activitiesRaw
    .map((row, i) => validateActivity(row, i))
    .filter((a): a is Activity => a !== null)

  const sources = sourcesRaw
    .map((row, i) => validateSourceDatum(row, i))
    .filter((s): s is SourceDatum => s !== null)

  const assumptions = assumptionsRaw
    .map((row, i) => validateAssumption(row, i))
    .filter((a): a is Assumption => a !== null)

  logger.info('App data loaded', {
    results: results.length,
    activities: activities.length,
    sources: sources.length,
    assumptions: assumptions.length,
  })

  return { results, activities, sources, assumptions, scopeDoc, reportDoc, crossCheckAnalysisDoc, crossCheckResponseDoc }
}
