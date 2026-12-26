import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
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

// Both components render a mobile card layout (md:hidden) and a desktop table layout
// (hidden md:block). jsdom applies no CSS so both are in the DOM simultaneously —
// use *AllBy* queries to avoid "found multiple elements" errors.

describe('SourceDataTable', () => {
  it('renders all rows when search query is empty', () => {
    render(<SourceDataTable sources={SOURCES} searchQuery="" />)
    expect(screen.getAllByText('SD_001').length).toBeGreaterThan(0)
    expect(screen.getAllByText('SD_002').length).toBeGreaterThan(0)
  })

  it('filters rows by search query', async () => {
    render(<SourceDataTable sources={SOURCES} searchQuery="IEA" />)
    expect(screen.getAllByText('SD_001').length).toBeGreaterThan(0)
    expect(screen.queryAllByText('SD_002')).toHaveLength(0)
  })

  it('filters rows by parameter name', () => {
    render(<SourceDataTable sources={SOURCES} searchQuery="grid_intensity" />)
    expect(screen.getAllByText('SD_001').length).toBeGreaterThan(0)
    expect(screen.queryAllByText('SD_002')).toHaveLength(0)
  })

  it('shows empty state message when no results match', () => {
    render(<SourceDataTable sources={SOURCES} searchQuery="xyznotfound" />)
    expect(screen.getAllByText(/No results match/).length).toBeGreaterThan(0)
  })

  it('shows row count', () => {
    render(<SourceDataTable sources={SOURCES} searchQuery="" />)
    expect(screen.getByText('2 rows')).toBeInTheDocument()
  })
})

describe('AssumptionsTable', () => {
  it('renders all rows when search query is empty', () => {
    render(<AssumptionsTable assumptions={ASSUMPTIONS} searchQuery="" />)
    expect(screen.getAllByText('AS_001').length).toBeGreaterThan(0)
    expect(screen.getAllByText('AS_002').length).toBeGreaterThan(0)
  })

  it('filters by assumption name', () => {
    render(<AssumptionsTable assumptions={ASSUMPTIONS} searchQuery="grid_co2" />)
    expect(screen.getAllByText('AS_001').length).toBeGreaterThan(0)
    expect(screen.queryAllByText('AS_002')).toHaveLength(0)
  })

  it('filters by rationale content', () => {
    render(<AssumptionsTable assumptions={ASSUMPTIONS} searchQuery="server replacement" />)
    expect(screen.getAllByText('AS_002').length).toBeGreaterThan(0)
    expect(screen.queryAllByText('AS_001')).toHaveLength(0)
  })

  it('shows empty state when no matches', () => {
    render(<AssumptionsTable assumptions={ASSUMPTIONS} searchQuery="nothingmatches" />)
    expect(screen.getAllByText(/No results match/).length).toBeGreaterThan(0)
  })

  it('sorts by column on header click', async () => {
    const user = userEvent.setup()
    render(<AssumptionsTable assumptions={ASSUMPTIONS} searchQuery="" />)
    // Target the column header specifically (not the <option> in the mobile sort select)
    const impactHeader = screen.getByRole('columnheader', { name: /Impact/i })
    const sortButton = within(impactHeader).getByRole('button')
    const rowIds = () =>
      within(screen.getByRole('table'))
        .getAllByText(/^AS_00\d$/)
        .map((cell) => cell.textContent)

    await user.click(sortButton)
    expect(impactHeader).toHaveAttribute('aria-sort', 'ascending')
    expect(rowIds()).toEqual(['AS_002', 'AS_001'])

    // The button keeps the focus, so the keyboard can reverse the order
    expect(sortButton).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(impactHeader).toHaveAttribute('aria-sort', 'descending')
    expect(rowIds()).toEqual(['AS_001', 'AS_002'])
  })
})
