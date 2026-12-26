import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import type { SourceDatum } from '@/types'
import { cn } from '@/lib/utils'

interface SourceDataTableProps {
  sources: SourceDatum[]
  searchQuery: string
}

type SortKey = keyof Pick<
  SourceDatum,
  'source_value_id' | 'activity_id' | 'parameter_name' | 'source_title' | 'source_year' | 'quality_tier'
>

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'source_value_id', label: 'ID' },
  { key: 'activity_id', label: 'Activity' },
  { key: 'parameter_name', label: 'Parameter' },
  { key: 'source_title', label: 'Source' },
  { key: 'source_year', label: 'Year' },
  { key: 'quality_tier', label: 'Tier' },
]

interface SortState {
  key: SortKey
  direction: 'asc' | 'desc'
}

function matches(source: SourceDatum, query: string): boolean {
  if (!query) return true
  const q = query.toLowerCase()
  return (
    source.parameter_name.toLowerCase().includes(q) ||
    source.source_title.toLowerCase().includes(q) ||
    source.extracted_text.toLowerCase().includes(q) ||
    source.notes.toLowerCase().includes(q) ||
    source.source_author.toLowerCase().includes(q)
  )
}

export function SourceDataTable({ sources, searchQuery }: SourceDataTableProps) {
  const [sort, setSort] = useState<SortState>({ key: 'source_value_id', direction: 'asc' })

  function toggleSort(key: SortKey) {
    setSort((prev) =>
      prev.key === key
        ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' }
    )
  }

  const filtered = useMemo(
    () => sources.filter((s) => matches(s, searchQuery)),
    [sources, searchQuery]
  )

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av = a[sort.key]
      const bv = b[sort.key]
      if (av == null && bv == null) return 0
      if (av == null) return 1
      if (bv == null) return -1
      const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true })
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
          <label htmlFor="source-sort" className="text-xs text-muted-foreground shrink-0">
            Sort by
          </label>
          <select
            id="source-sort"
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
        {sorted.map((s) => (
          <div key={s.source_value_id} className="rounded-md border bg-background p-3 text-xs">
            <div className="mb-2 flex items-start justify-between gap-2">
              <span className="font-mono font-semibold">{s.source_value_id}</span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="rounded bg-muted px-1.5 py-0.5 text-xs">{s.quality_tier}</span>
                {s.used_in_analysis && (
                  <span className="rounded bg-green-100 px-1.5 py-0.5 text-xs text-green-800 dark:bg-green-900 dark:text-green-200">
                    Used
                  </span>
                )}
              </div>
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
              {s.activity_id && (
                <>
                  <dt className="text-muted-foreground">Activity</dt>
                  <dd>{s.activity_id}</dd>
                </>
              )}
              <dt className="text-muted-foreground">Parameter</dt>
              <dd>{s.parameter_name}</dd>
              <dt className="text-muted-foreground">Value</dt>
              <dd className="font-mono">
                {s.value_numeric != null ? s.value_numeric : '—'}
                {s.unit_original ? ` ${s.unit_original}` : ''}
              </dd>
              <dt className="text-muted-foreground">Source</dt>
              <dd>
                {s.source_locator ? (
                  <a
                    href={s.source_locator}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-primary"
                  >
                    {s.source_title}
                  </a>
                ) : (
                  s.source_title
                )}
              </dd>
              {s.source_author && (
                <>
                  <dt className="text-muted-foreground">Author</dt>
                  <dd>{s.source_author}</dd>
                </>
              )}
              <dt className="text-muted-foreground">Year</dt>
              <dd>{s.source_year ?? '—'}</dd>
            </dl>
          </div>
        ))}
      </div>

      {/* Desktop: table layout */}
      <div className="hidden md:block rounded-md border overflow-hidden">
        <table className="w-full table-fixed text-sm">
          <thead className="bg-muted/50">
            <tr>
              {sortableHeader('source_value_id', 'ID', 'w-[9%]')}
              {sortableHeader('activity_id', 'Activity', 'w-[11%]')}
              {sortableHeader('parameter_name', 'Parameter', 'w-[16%]')}
              <th
                scope="col"
                className="w-[13%] px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Value
              </th>
              {sortableHeader('source_title', 'Source', 'w-[30%]')}
              {sortableHeader('source_year', 'Year', 'w-[7%]')}
              {sortableHeader('quality_tier', 'Tier', 'w-[8%]')}
              <th
                scope="col"
                className="w-[6%] px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Used
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((s, i) => (
              <tr key={s.source_value_id} className={cn('border-t', i % 2 === 0 ? 'bg-background' : 'bg-muted/20')}>
                <td className="px-3 py-2 font-mono text-xs break-all">{s.source_value_id}</td>
                <td className="px-3 py-2 text-xs break-words">{s.activity_id || '—'}</td>
                <td className="px-3 py-2 text-xs break-words">{s.parameter_name}</td>
                <td className="px-3 py-2 font-mono text-xs break-words">
                  {s.value_numeric != null ? s.value_numeric : '—'}
                  {s.unit_original ? ` ${s.unit_original}` : ''}
                </td>
                <td className="px-3 py-2 text-xs break-words">
                  {s.source_locator ? (
                    <a
                      href={s.source_locator}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-primary"
                    >
                      {s.source_title}
                    </a>
                  ) : (
                    s.source_title
                  )}
                </td>
                <td className="px-3 py-2 text-xs">{s.source_year ?? '—'}</td>
                <td className="px-3 py-2 text-xs">{s.quality_tier}</td>
                <td className="px-3 py-2 text-xs">{s.used_in_analysis ? 'Yes' : 'No'}</td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr>
                <td colSpan={8} className="px-3 py-8 text-center text-sm text-muted-foreground">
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
