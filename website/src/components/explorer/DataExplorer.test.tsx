import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SourceDataTable } from './SourceDataTable'
import { AssumptionsTable } from './AssumptionsTable'
import type { SourceDatum, Assumption } from '@/types'

const SOURCES: SourceDatum[] = [
  {
    source_value_id: 'SD_001',
    activity_id: 'act_a',
    parameter_name: 'grid_intensity',
    value_numeric: 445,
    unit_original: 'gCO2/kWh',
    source_title: 'IEA Emissions Factors 2024',
    source_author: 'IEA',
    source_year: 2024,
    source_locator: 'https://iea.org',
    extracted_text: 'Global average CO2 factor approximately 445 gCO2/kWh',
    quality_tier: 'official_doc',
    used_in_analysis: true,
    notes: '',
  },
  {
    source_value_id: 'SD_002',
    activity_id: 'act_b',
    parameter_name: 'server_pue',
    value_numeric: 1.4,
    unit_original: '',
    source_title: 'Uptime Institute Annual Survey 2023',
    source_author: 'Uptime Institute',
    source_year: 2023,
    source_locator: '',
    extracted_text: 'Average PUE across data centers is 1.4',
    quality_tier: 'industry_report',
    used_in_analysis: false,
    notes: '',
  },
]

const ASSUMPTIONS: Assumption[] = [
  {
    assumption_id: 'AS_001',
    activity_id: 'act_a',
    assumption_name: 'grid_co2_intensity_central',
    assumption_value: '445',
    unit: 'gCO2e/kWh',
    rationale: 'Use IEA 2024 global average',
    based_on_source_value_ids: 'SD_001',
    uncertainty_impact: 'medium',
    notes: '',
  },
  {
    assumption_id: 'AS_002',
    activity_id: 'act_b',
    assumption_name: 'server_lifetime_years',
    assumption_value: '4',
    unit: 'years',
    rationale: 'Industry standard server replacement cycle',
    based_on_source_value_ids: '',
    uncertainty_impact: 'low',
    notes: '',
  },
]

describe('SourceDataTable', () => {
  it('renders all rows when search query is empty', () => {
    render(<SourceDataTable sources={SOURCES} searchQuery="" />)
    expect(screen.getByText('SD_001')).toBeInTheDocument()
    expect(screen.getByText('SD_002')).toBeInTheDocument()
  })

  it('filters rows by search query', async () => {
    render(<SourceDataTable sources={SOURCES} searchQuery="IEA" />)
    expect(screen.getByText('SD_001')).toBeInTheDocument()
    expect(screen.queryByText('SD_002')).not.toBeInTheDocument()
  })

  it('filters rows by parameter name', () => {
    render(<SourceDataTable sources={SOURCES} searchQuery="grid_intensity" />)
    expect(screen.getByText('SD_001')).toBeInTheDocument()
    expect(screen.queryByText('SD_002')).not.toBeInTheDocument()
  })

  it('shows empty state message when no results match', () => {
    render(<SourceDataTable sources={SOURCES} searchQuery="xyznotfound" />)
    expect(screen.getByText(/No results match/)).toBeInTheDocument()
  })

  it('shows row count', () => {
    render(<SourceDataTable sources={SOURCES} searchQuery="" />)
    expect(screen.getByText('2 rows')).toBeInTheDocument()
  })
})

describe('AssumptionsTable', () => {
  it('renders all rows when search query is empty', () => {
    render(<AssumptionsTable assumptions={ASSUMPTIONS} searchQuery="" />)
    expect(screen.getByText('AS_001')).toBeInTheDocument()
    expect(screen.getByText('AS_002')).toBeInTheDocument()
  })

  it('filters by assumption name', () => {
    render(<AssumptionsTable assumptions={ASSUMPTIONS} searchQuery="grid_co2" />)
    expect(screen.getByText('AS_001')).toBeInTheDocument()
    expect(screen.queryByText('AS_002')).not.toBeInTheDocument()
  })

  it('filters by rationale content', () => {
    render(<AssumptionsTable assumptions={ASSUMPTIONS} searchQuery="server replacement" />)
    expect(screen.getByText('AS_002')).toBeInTheDocument()
    expect(screen.queryByText('AS_001')).not.toBeInTheDocument()
  })

  it('shows empty state when no matches', () => {
    render(<AssumptionsTable assumptions={ASSUMPTIONS} searchQuery="nothingmatches" />)
    expect(screen.getByText(/No results match/)).toBeInTheDocument()
  })

  it('sorts by column on header click', async () => {
    const user = userEvent.setup()
    render(<AssumptionsTable assumptions={ASSUMPTIONS} searchQuery="" />)
    const impactHeader = screen.getByText('Impact')
    await user.click(impactHeader)
    // Both rows should still be visible after sort
    expect(screen.getByText('AS_001')).toBeInTheDocument()
    expect(screen.getByText('AS_002')).toBeInTheDocument()
  })
})
