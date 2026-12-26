import { afterEach, describe, expect, it } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useAppStore } from '@/store/app-store'
import type { Activity, AppData, SourceDatum } from '@/types'
import { ActivityDetailPanel } from './ActivityDetailPanel'

// The panel reads only a few of the fields
const DATA = {
  activities: [{ activity_id: 'act_a', activity_label: 'Activity A' } as Activity],
  results: [],
  assumptions: [],
  sources: [
    {
      source_value_id: 'SD_1',
      activity_id: 'act_a',
      source_title: 'A paper',
      quality_tier: 'academic_paper',
    } as SourceDatum,
  ],
} as unknown as AppData

describe('ActivityDetailPanel', () => {
  afterEach(() => useAppStore.setState({ data: null, selectedActivityId: null }))

  it('names the source tier and gives the focus back when it closes', async () => {
    const user = userEvent.setup()
    useAppStore.setState({ data: DATA })
    render(
      <>
        <button onClick={() => useAppStore.getState().setSelectedActivity('act_a')}>Open</button>
        <ActivityDetailPanel />
      </>
    )

    await user.tab()
    await user.keyboard('{Enter}')
    expect(await screen.findByRole('dialog', { name: 'Activity A' })).toBeInTheDocument()
    expect(screen.getByText('Academic')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.getByRole('button', { name: 'Open' })).toHaveFocus())
  })
})
