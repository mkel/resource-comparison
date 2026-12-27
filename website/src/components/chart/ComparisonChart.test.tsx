import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactElement } from 'react'
import { cloneElement } from 'react'
import { useAppStore } from '@/store/app-store'
import type { ChartDataPoint } from '@/types'
import { ComparisonChart } from './ComparisonChart'

// jsdom has no layout: give the chart a fixed size instead of a measured one
vi.mock('recharts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('recharts')>()),
  ResponsiveContainer: ({
    children,
  }: {
    children: ReactElement<{ width?: number; height?: number }>
  }) => cloneElement(children, { width: 600, height: 400 }),
}))

function point(id: string, label: string, central: number): ChartDataPoint {
  return {
    activity_id: id,
    label,
    central,
    low: central / 2,
    high: central * 2,
    errorLow: central / 2,
    errorHigh: central,
    category: 'food',
    confidence: 'medium',
    unit: 'g_co2e',
  }
}

const DATA = [point('act_a', 'Activity A', 50), point('act_b', 'Activity B', 5)]

describe('ComparisonChart', () => {
  beforeEach(() => useAppStore.setState({ selectedActivityId: null }))
  afterEach(() => useAppStore.setState({ selectedActivityId: null }))

  it.each(['{Enter}', ' '])('opens the details from the keyboard with "%s"', async (key) => {
    const user = userEvent.setup()
    render(<ComparisonChart data={DATA} />)

    screen.getByRole('button', { name: 'Show details: Activity B' }).focus()
    await user.keyboard(key)

    expect(useAppStore.getState().selectedActivityId).toBe('act_b')
  })

  it('opens the details when a label is clicked', async () => {
    const user = userEvent.setup()
    render(<ComparisonChart data={DATA} />)

    await user.click(screen.getByRole('button', { name: 'Show details: Activity A' }))

    expect(useAppStore.getState().selectedActivityId).toBe('act_a')
  })

  it('says so when there is nothing to display', () => {
    render(<ComparisonChart data={[]} />)
    expect(screen.getByText(/No activities to display/)).toBeInTheDocument()
  })
})
