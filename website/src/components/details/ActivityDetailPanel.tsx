import { useRef } from 'react'
import { useAppStore } from '@/store/app-store'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ConfidenceBadge } from '@/components/shared/ConfidenceBadge'
import { AssumptionCard } from './AssumptionCard'
import { SourceCard } from './SourceCard'

export function ActivityDetailPanel() {
  const selectedActivityId = useAppStore((s) => s.selectedActivityId)
  const setSelectedActivity = useAppStore((s) => s.setSelectedActivity)
  const data = useAppStore((s) => s.data)
  const activeMetric = useAppStore((s) => s.activeMetric)

  const openedFromRef = useRef<Element | null>(null)

  if (!selectedActivityId || !data) return null

  const activity = data.activities.find((a) => a.activity_id === selectedActivityId)
  if (!activity) return null

  const result = data.results.find(
    (r) => r.activity_id === selectedActivityId && r.metric === activeMetric
  )

  // Activity-specific assumptions + shared global assumptions (empty activity_id)
  const activityAssumptions = data.assumptions.filter((a) => a.activity_id === selectedActivityId)
  const sharedAssumptions = data.assumptions.filter((a) => a.activity_id === '')
  const assumptions = [...activityAssumptions, ...sharedAssumptions]

  // Source IDs explicitly referenced by the displayed assumptions
  const referencedSourceIds = new Set(
    assumptions.flatMap((a) => a.based_on_source_value_ids.split(' ').filter(Boolean))
  )

  // Activity-specific sources + shared global sources + any sources referenced by assumptions
  const activitySources = data.sources.filter((s) => s.activity_id === selectedActivityId)
  const sharedSources = data.sources.filter((s) => s.activity_id === '')
  const directSourceIds = new Set([
    ...activitySources.map((s) => s.source_value_id),
    ...sharedSources.map((s) => s.source_value_id),
  ])
  const referencedSources = data.sources.filter(
    (s) => referencedSourceIds.has(s.source_value_id) && !directSourceIds.has(s.source_value_id)
  )
  const sources = [...activitySources, ...sharedSources, ...referencedSources]

  return (
    <Sheet open={!!selectedActivityId} onOpenChange={(open) => !open && setSelectedActivity(null)}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg overflow-y-auto"
        // The chart opens this panel, not a SheetTrigger, so give the focus back here
        onOpenAutoFocus={() => {
          openedFromRef.current = document.activeElement
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          const opener = openedFromRef.current
          if (opener instanceof HTMLElement || opener instanceof SVGElement) opener.focus()
        }}
      >
        <SheetHeader>
          <SheetTitle>{activity.activity_label}</SheetTitle>
          <SheetDescription>{activity.functional_unit}</SheetDescription>
        </SheetHeader>

        <div className="mt-4 space-y-4">
          {result && (
            <div className="rounded-md border bg-muted/30 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">
                    {result.central.toFixed(3)}{' '}
                    <span className="text-base font-normal text-muted-foreground">{result.unit}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Range: {result.low.toFixed(3)} – {result.high.toFixed(3)} {result.unit}
                  </p>
                </div>
                <ConfidenceBadge confidence={result.confidence} />
              </div>
            </div>
          )}

          {activity.activity_description && (
            <p className="text-sm text-muted-foreground">{activity.activity_description}</p>
          )}

          <Accordion type="multiple" defaultValue={['assumptions', 'sources']}>
            <AccordionItem value="assumptions">
              <AccordionTrigger>
                Assumptions{assumptions.length > 0 && ` (${assumptions.length})`}
              </AccordionTrigger>
              <AccordionContent>
                {assumptions.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No assumptions recorded.</p>
                ) : (
                  <div className="space-y-2">
                    {assumptions.map((a) => (
                      <AssumptionCard
                        key={a.assumption_id}
                        assumption={a}
                        isShared={a.activity_id !== selectedActivityId}
                      />
                    ))}
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="sources">
              <AccordionTrigger>
                Sources{sources.length > 0 && ` (${sources.length})`}
              </AccordionTrigger>
              <AccordionContent>
                {sources.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No sources recorded.</p>
                ) : (
                  <div className="space-y-2">
                    {sources.map((s) => (
                      <SourceCard
                        key={s.source_value_id}
                        source={s}
                        isShared={s.activity_id !== selectedActivityId}
                      />
                    ))}
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </SheetContent>
    </Sheet>
  )
}
