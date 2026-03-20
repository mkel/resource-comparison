import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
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

  function SortIcon({ col }: { col: SortKey }) {
    if (sort.key !== col) return <ChevronUp className="h-3 w-3 opacity-30" />
    return sort.direction === 'asc' ? (
      <ChevronUp className="h-3 w-3" />
    ) : (
      <ChevronDown className="h-3 w-3" />
    )
  }

  function Th({ col, label }: { col: SortKey; label: string }) {
    return (
      <th
        scope="col"
        className="cursor-pointer select-none whitespace-nowrap px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground"
        onClick={() => toggleSort(col)}
        aria-sort={sort.key === col ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}
      >
        <span className="flex items-center gap-1">
          {label}
          <SortIcon col={col} />
        </span>
      </th>
    )
  }

  return (
    <div>
      <p className="mb-2 text-xs text-muted-foreground">{filtered.length} rows</p>
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <Th col="source_value_id" label="ID" />
              <Th col="activity_id" label="Activity" />
              <Th col="parameter_name" label="Parameter" />
              <th scope="col" className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Value
              </th>
              <Th col="source_title" label="Source" />
              <Th col="source_year" label="Year" />
              <Th col="quality_tier" label="Tier" />
              <th scope="col" className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Used
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((s, i) => (
              <tr key={s.source_value_id} className={cn('border-t', i % 2 === 0 ? 'bg-background' : 'bg-muted/20')}>
                <td className="px-3 py-2 font-mono text-xs">{s.source_value_id}</td>
                <td className="px-3 py-2 text-xs">{s.activity_id || '—'}</td>
                <td className="px-3 py-2 text-xs">{s.parameter_name}</td>
                <td className="px-3 py-2 font-mono text-xs whitespace-nowrap">
                  {s.value_numeric != null ? s.value_numeric : '—'}
                  {s.unit_original ? ` ${s.unit_original}` : ''}
                </td>
                <td className="px-3 py-2 text-xs max-w-[200px] truncate" title={s.source_title}>
                  {s.source_title}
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
