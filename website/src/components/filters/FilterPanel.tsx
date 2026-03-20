import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { CategoryFilter } from './CategoryFilter'
import { ActivitySelector } from './ActivitySelector'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

function FilterContent() {
  return (
    <div className="space-y-5">
      <CategoryFilter />
      <Separator />
      <ActivitySelector />
    </div>
  )
}

export function FilterPanel() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className="hidden lg:block w-72 shrink-0 overflow-y-auto rounded-lg border bg-card p-4"
        aria-label="Filter panel"
      >
        <h2 className="mb-4 text-sm font-semibold">Filters</h2>
        <FilterContent />
      </aside>

      {/* Mobile sheet trigger */}
      <div className="lg:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-4">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  )
}
