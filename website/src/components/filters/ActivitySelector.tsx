import { useAppStore } from '@/store/app-store'
import { CATEGORY_LABELS } from '@/components/chart/categoryColors'
import type { ActivityCategory } from '@/types'
import { Button } from '@/components/ui/button'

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

export function ActivitySelector() {
  const data = useAppStore((s) => s.data)
  const selectedCategories = useAppStore((s) => s.selectedCategories)
  const deselectedActivityIds = useAppStore((s) => s.deselectedActivityIds)
  const toggleActivity = useAppStore((s) => s.toggleActivity)
  const selectAllActivities = useAppStore((s) => s.selectAllActivities)
  const deselectAllActivities = useAppStore((s) => s.deselectAllActivities)

  if (!data) return null

  const visibleCategories = ALL_CATEGORIES.filter((c) => selectedCategories.has(c))
  const activitiesByCategory = visibleCategories
    .map((cat) => ({
      category: cat,
      activities: data.activities.filter((a) => a.activity_category === cat),
    }))
    .filter((g) => g.activities.length > 0)

  if (activitiesByCategory.length === 0) return null

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Activities
        </h3>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" onClick={selectAllActivities} className="h-6 px-2 text-xs">
            All
          </Button>
          <Button variant="ghost" size="sm" onClick={deselectAllActivities} className="h-6 px-2 text-xs">
            None
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {activitiesByCategory.map(({ category, activities }) => (
          <div key={category}>
            <p className="mb-1 text-xs font-medium text-muted-foreground">
              {CATEGORY_LABELS[category]}
            </p>
            <div className="space-y-1">
              {activities.map((activity) => {
                const checked = !deselectedActivityIds.has(activity.activity_id)
                return (
                  <label
                    key={activity.activity_id}
                    className="flex cursor-pointer items-center gap-2 rounded px-1 py-0.5 text-sm hover:bg-muted"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleActivity(activity.activity_id)}
                      className="h-3.5 w-3.5 rounded border-gray-300"
                    />
                    <span className="leading-tight">{activity.activity_label}</span>
                  </label>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
