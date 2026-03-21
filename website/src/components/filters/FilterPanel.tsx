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
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-80 overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>
        <div className="mt-4">
          <FilterContent />
        </div>
      </SheetContent>
    </Sheet>
  )
}
