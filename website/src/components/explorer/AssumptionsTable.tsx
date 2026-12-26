import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import type { Assumption } from '@/types'
import { cn } from '@/lib/utils'

interface AssumptionsTableProps {
  assumptions: Assumption[]
  searchQuery: string
}

type SortKey = keyof Pick<
  Assumption,
  'assumption_id' | 'activity_id' | 'assumption_name' | 'uncertainty_impact'
>

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'assumption_id', label: 'ID' },
  { key: 'activity_id', label: 'Activity' },
  { key: 'assumption_name', label: 'Name' },
  { key: 'uncertainty_impact', label: 'Uncertainty' },
]

interface SortState {
  key: SortKey
  direction: 'asc' | 'desc'
}

function matches(assumption: Assumption, query: string): boolean {
  if (!query) return true
  const q = query.toLowerCase()
  return (
    assumption.assumption_name.toLowerCase().includes(q) ||
    assumption.rationale.toLowerCase().includes(q) ||
    assumption.notes.toLowerCase().includes(q) ||
    assumption.activity_id.toLowerCase().includes(q)
  )
}

export function AssumptionsTable({ assumptions, searchQuery }: AssumptionsTableProps) {
  const [sort, setSort] = useState<SortState>({ key: 'assumption_id', direction: 'asc' })

  function toggleSort(key: SortKey) {
    setSort((prev) =>
      prev.key === key
        ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' }
    )
  }

  const filtered = useMemo(
    () => assumptions.filter((a) => matches(a, searchQuery)),
    [assumptions, searchQuery]
  )

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av = a[sort.key]
      const bv = b[sort.key]
      const cmp = String(av ?? '').localeCompare(String(bv ?? ''), undefined, { numeric: true })
      return sort.direction === 'asc' ? cmp : -cmp
    })
  }, [filtered, sort])

  function sortIcon(col: SortKey) {
    if (sort.key !== col) return <ChevronUp className="h-3 w-3 opacity-30" />
    return sort.direction === 'asc' ? (
      <ChevronUp className="h-3 w-3" />
    ) : (
      <ChevronDown className="h-3 w-3" />
    )
  }

  // Plain function, not a component: a component defined here would remount on every
  // render and drop the keyboard focus from the button that was just pressed
  function sortableHeader(col: SortKey, label: string, className: string) {
    return (
      <th
        scope="col"
        className={cn(
          'px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground',
          className
        )}
        aria-sort={sort.key === col ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}
      >
        <button
          type="button"
          onClick={() => toggleSort(col)}
          className="flex w-full select-none items-center gap-1 text-left uppercase tracking-wider hover:text-foreground"
        >
          {label}
          {sortIcon(col)}
        </button>
      </th>
    )
  }

  return (
    <div>
      <p className="mb-2 text-xs text-muted-foreground">{filtered.length} rows</p>

      {/* Mobile: card layout */}
      <div className="md:hidden space-y-2">
        <div className="flex items-center gap-2 pb-1">
          <label htmlFor="assumption-sort" className="text-xs text-muted-foreground shrink-0">
            Sort by
          </label>
          <select
            id="assumption-sort"
            value={sort.key}
            onChange={(e) => setSort({ key: e.target.value as SortKey, direction: sort.direction })}
            className="flex-1 rounded border bg-background px-2 py-1 text-xs text-foreground"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => setSort((s) => ({ ...s, direction: s.direction === 'asc' ? 'desc' : 'asc' }))}
            className="flex items-center gap-1 rounded border px-2 py-1 text-xs text-muted-foreground hover:text-foreground"
            aria-label={`Sort direction: ${sort.direction}`}
          >
            <ChevronsUpDown className="h-3 w-3" />
            {sort.direction === 'asc' ? 'A→Z' : 'Z→A'}
          </button>
        </div>

        {sorted.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">No results match your search.</p>
        )}
        {sorted.map((a) => (
          <div key={a.assumption_id} className="rounded-md border bg-background p-3 text-xs">
            <div className="mb-2 flex items-start justify-between gap-2">
              <span className="font-mono font-semibold">{a.assumption_id}</span>
              {a.uncertainty_impact && (
                <span className="rounded bg-muted px-1.5 py-0.5 text-xs capitalize shrink-0">
                  {a.uncertainty_impact}
                </span>
              )}
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
              {a.activity_id && (
                <>
                  <dt className="text-muted-foreground">Activity</dt>
                  <dd>{a.activity_id}</dd>
                </>
              )}
              <dt className="text-muted-foreground">Name</dt>
              <dd>{a.assumption_name}</dd>
              <dt className="text-muted-foreground">Value</dt>
              <dd className="font-mono">
                {a.assumption_value}
                {a.unit ? ` ${a.unit}` : ''}
              </dd>
              {a.rationale && (
                <>
                  <dt className="text-muted-foreground">Rationale</dt>
                  <dd>{a.rationale}</dd>
                </>
              )}
            </dl>
          </div>
        ))}
      </div>

      {/* Desktop: table layout */}
      <div className="hidden md:block rounded-md border overflow-hidden">
        <table className="w-full table-fixed text-sm">
          <thead className="bg-muted/50">
            <tr>
              {sortableHeader('assumption_id', 'ID', 'w-[11%]')}
              {sortableHeader('activity_id', 'Activity', 'w-[13%]')}
              {sortableHeader('assumption_name', 'Name', 'w-[18%]')}
              <th
                scope="col"
                className="w-[13%] px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Value
              </th>
              {sortableHeader('uncertainty_impact', 'Uncertainty Impact', 'w-[10%]')}
              <th
                scope="col"
                className="w-[35%] px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Rationale
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((a, i) => (
              <tr key={a.assumption_id} className={cn('border-t', i % 2 === 0 ? 'bg-background' : 'bg-muted/20')}>
                <td className="px-3 py-2 font-mono text-xs break-all">{a.assumption_id}</td>
                <td className="px-3 py-2 text-xs break-words">{a.activity_id || '—'}</td>
                <td className="px-3 py-2 text-xs break-words">{a.assumption_name}</td>
                <td className="px-3 py-2 font-mono text-xs break-words">
                  {a.assumption_value}
                  {a.unit ? ` ${a.unit}` : ''}
                </td>
                <td className="px-3 py-2 text-xs capitalize">{a.uncertainty_impact || '—'}</td>
                <td className="px-3 py-2 text-xs break-words">{a.rationale || '—'}</td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-8 text-center text-sm text-muted-foreground">
                  No results match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
