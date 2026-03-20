import { useAppStore } from '@/store/app-store'
import { CATEGORY_COLORS, CATEGORY_LABELS } from '@/components/chart/categoryColors'
import type { ActivityCategory } from '@/types'
import { cn } from '@/lib/utils'

const ALL_CATEGORIES: ActivityCategory[] = [
  'llm_chat',
  'image_generation',
  'video_generation',
  'social_media',
  'transport',
  'streaming',
  'food',
  'gaming',
]

export function CategoryFilter() {
  const selectedCategories = useAppStore((s) => s.selectedCategories)
  const toggleCategory = useAppStore((s) => s.toggleCategory)

  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Categories
      </h3>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {ALL_CATEGORIES.map((cat) => {
          const active = selectedCategories.has(cat)
          return (
            <button
              key={cat}
              type="button"
              onClick={() => toggleCategory(cat)}
              aria-pressed={active}
              className={cn(
                'flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                active
                  ? 'border-transparent text-white'
                  : 'border-border bg-background text-muted-foreground hover:bg-muted'
              )}
              style={active ? { backgroundColor: CATEGORY_COLORS[cat] } : undefined}
            >
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: CATEGORY_COLORS[cat] }}
                aria-hidden="true"
              />
              {CATEGORY_LABELS[cat]}
            </button>
          )
        })}
      </div>
    </div>
  )
}
