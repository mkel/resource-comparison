import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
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
              <Th col="assumption_id" label="ID" />
              <Th col="activity_id" label="Activity" />
              <Th col="assumption_name" label="Name" />
              <th scope="col" className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Value
              </th>
              <Th col="uncertainty_impact" label="Impact" />
              <th scope="col" className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Rationale
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((a, i) => (
              <tr key={a.assumption_id} className={cn('border-t', i % 2 === 0 ? 'bg-background' : 'bg-muted/20')}>
                <td className="px-3 py-2 font-mono text-xs">{a.assumption_id}</td>
                <td className="px-3 py-2 text-xs">{a.activity_id || '—'}</td>
                <td className="px-3 py-2 text-xs">{a.assumption_name}</td>
                <td className="px-3 py-2 font-mono text-xs whitespace-nowrap">
                  {a.assumption_value}
                  {a.unit ? ` ${a.unit}` : ''}
                </td>
                <td className="px-3 py-2 text-xs capitalize">{a.uncertainty_impact || '—'}</td>
                <td className="px-3 py-2 text-xs max-w-[240px]">
                  <span className="line-clamp-2" title={a.rationale}>
                    {a.rationale || '—'}
                  </span>
                </td>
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
