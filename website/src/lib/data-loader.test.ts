import { describe, it, expect, vi, afterEach } from 'vitest'
import { loadAppData, DataLoadError } from './data-loader'

function makeCsvRow(overrides: Record<string, unknown> = {}) {
  return {
    activity_id: 'test_act',
    metric: 'co2e_g',
    low: 1.0,
    central: 2.0,
    high: 3.0,
    unit: 'g_co2e',
    confidence: 'medium',
    ...overrides,
  }
}

function rowsToCsv(headers: string[], rows: Record<string, unknown>[]): string {
  const head = headers.join(',')
  const body = rows.map((r) => headers.map((h) => r[h] ?? '').join(',')).join('\n')
  return `${head}\n${body}`
}

const RESULT_HEADERS = ['activity_id', 'metric', 'low', 'central', 'high', 'unit', 'confidence']
const ACTIVITY_HEADERS = [
  'activity_id',
  'activity_label',
  'activity_category',
  'activity_description',
  'functional_unit',
  'baseline_or_variant',
  'parent_activity_id',
  'domain',
  'duration_seconds',
  'storage_duration_days',
  'network_condition',
  'model_family',
  'resolution',
  'distance_km',
  'notes',
]
const SOURCE_HEADERS = ['source_value_id', 'activity_id', 'parameter_name', 'value_numeric', 'unit_original', 'source_title', 'source_author', 'source_year', 'source_locator', 'extracted_text', 'quality_tier', 'used_in_analysis', 'notes']
const ASSUMPTION_HEADERS = ['assumption_id', 'activity_id', 'assumption_name', 'assumption_value', 'unit', 'rationale', 'based_on_source_value_ids', 'uncertainty_impact', 'notes']

function makeActivity(overrides: Record<string, unknown> = {}) {
  return {
    activity_id: 'test_act',
    activity_label: 'Test Activity',
    activity_category: 'llm_chat',
    activity_description: 'A test',
    functional_unit: '1 hour',
    baseline_or_variant: 'baseline',
    parent_activity_id: '',
    domain: 'digital',
    duration_seconds: 3600,
    storage_duration_days: '',
    network_condition: '',
    model_family: '',
    resolution: '',
    distance_km: '',
    notes: '',
    ...overrides,
  }
}

function makeSource(overrides: Record<string, unknown> = {}) {
  return {
    source_value_id: 'SD_001',
    activity_id: 'test_act',
    parameter_name: 'test_param',
    value_numeric: 42,
    unit_original: 'kWh',
    source_title: 'Test Source',
    source_author: 'Author A',
    source_year: 2024,
    source_locator: 'https://example.com',
    extracted_text: 'Sample text',
    quality_tier: 'official_doc',
    used_in_analysis: true,
    notes: '',
    ...overrides,
  }
}

function makeAssumption(overrides: Record<string, unknown> = {}) {
  return {
    assumption_id: 'AS_001',
    activity_id: 'test_act',
    assumption_name: 'Test Assumption',
    assumption_value: '0.5',
    unit: 'kWh',
    rationale: 'Based on IEA',
    based_on_source_value_ids: 'SD_001',
    uncertainty_impact: 'medium',
    notes: '',
    ...overrides,
  }
}

function makeResponses(
  results: Record<string, unknown>[],
  activities: Record<string, unknown>[],
  sources: Record<string, unknown>[],
  assumptions: Record<string, unknown>[]
) {
  // BASE_URL in vitest defaults to '/', so data-loader builds '/data/filename'
  function respond(url: string) {
    const name = url.split('/data/')[1]
    const fileMap: Record<string, string> = {
      'final_results.csv': rowsToCsv(RESULT_HEADERS, results),
      'activities.csv': rowsToCsv(ACTIVITY_HEADERS, activities),
      'source_data.csv': rowsToCsv(SOURCE_HEADERS, sources),
      'assumptions.csv': rowsToCsv(ASSUMPTION_HEADERS, assumptions),
      '01_scope_and_assumptions.md': '# Scope\n\nSome content.',
      'report.md': '# Report\n\nSome report content.',
      'cross-check-analysis.md': '# Cross-check Analysis\n\nSome content.',
      'cross-check-response.md': '# Cross-check Response\n\nSome content.',
    }
    if (name && fileMap[name] !== undefined) {
      return Promise.resolve({ ok: true, status: 200, text: () => Promise.resolve(fileMap[name]) })
    }
    return Promise.resolve({ ok: false, status: 404, text: () => Promise.resolve('') })
  }

  return vi.fn(respond)
}

describe('loadAppData', () => {
  const originalFetch = global.fetch

  afterEach(() => {
    global.fetch = originalFetch
    vi.restoreAllMocks()
  })

  it('loads and validates all CSVs on happy path', async () => {
    global.fetch = makeResponses(
      [makeCsvRow()],
      [makeActivity()],
      [makeSource()],
      [makeAssumption()]
    ) as unknown as typeof fetch

    const data = await loadAppData()
    expect(data.results).toHaveLength(1)
    expect(data.activities).toHaveLength(1)
    expect(data.sources).toHaveLength(1)
    expect(data.assumptions).toHaveLength(1)
    expect(data.scopeDoc).toContain('# Scope')
    expect(data.reportDoc).toContain('# Report')
  })

  it('skips malformed result rows and warns', async () => {
    global.fetch = makeResponses(
      [makeCsvRow(), { activity_id: 'bad', metric: 'unknown_metric', low: 'x', central: null, high: null, unit: '', confidence: 'invalid' }],
      [makeActivity()],
      [makeSource()],
      [makeAssumption()]
    ) as unknown as typeof fetch

    const data = await loadAppData()
    expect(data.results).toHaveLength(1)
  })

  it('skips malformed activity rows', async () => {
    global.fetch = makeResponses(
      [makeCsvRow()],
      [makeActivity(), { activity_id: '', activity_label: 'Missing ID', activity_category: 'llm_chat' }],
      [makeSource()],
      [makeAssumption()]
    ) as unknown as typeof fetch

    const data = await loadAppData()
    expect(data.activities).toHaveLength(1)
  })

  it('throws DataLoadError on fetch failure', async () => {
    global.fetch = vi.fn(() => Promise.reject(new Error('Network down'))) as unknown as typeof fetch

    await expect(loadAppData()).rejects.toBeInstanceOf(DataLoadError)
  })

  it('throws DataLoadError on HTTP error status', async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({ ok: false, status: 404, text: () => Promise.resolve('') })
    ) as unknown as typeof fetch

    await expect(loadAppData()).rejects.toBeInstanceOf(DataLoadError)
  })

  it('returns empty arrays for empty CSVs', async () => {
    global.fetch = makeResponses([], [], [], []) as unknown as typeof fetch

    const data = await loadAppData()
    expect(data.results).toHaveLength(0)
    expect(data.activities).toHaveLength(0)
    expect(data.sources).toHaveLength(0)
    expect(data.assumptions).toHaveLength(0)
  })
})
