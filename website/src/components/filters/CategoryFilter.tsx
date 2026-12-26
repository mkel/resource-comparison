import { useAppStore } from '@/store/app-store'
import { getCategoryColor, getCategoryLabel } from '@/components/chart/categoryColors'
import { cn } from '@/lib/utils'

export function CategoryFilter() {
  const data = useAppStore((s) => s.data)
  const selectedCategories = useAppStore((s) => s.selectedCategories)
  const toggleCategory = useAppStore((s) => s.toggleCategory)

  if (!data) return null

  const allCategories = [...new Set(data.activities.map((a) => a.activity_category))]

  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Categories
      </h3>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {allCategories.map((cat) => {
          const active = selectedCategories.has(cat)
          const color = getCategoryColor(cat)
          return (
            <button
              key={cat}
              type="button"
              onClick={() => toggleCategory(cat)}
              aria-pressed={active}
              className={cn(
                'flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                active
                  ? 'border-transparent text-slate-950'
                  : 'border-border bg-background text-muted-foreground hover:bg-muted'
              )}
              style={active ? { backgroundColor: color } : undefined}
            >
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
              {getCategoryLabel(cat)}
            </button>
          )
        })}
      </div>
    </div>
  )
}
