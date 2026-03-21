import { useAppStore } from '@/store/app-store'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import { SourceDataTable } from './SourceDataTable'
import { AssumptionsTable } from './AssumptionsTable'

export function DataExplorer() {
  const data = useAppStore((s) => s.data)
  const searchQuery = useAppStore((s) => s.searchQuery)
  const setSearchQuery = useAppStore((s) => s.setSearchQuery)

  if (!data) return null

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-semibold">Data Explorer</h2>
        <div className="relative flex-1 max-w-sm">
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder="Search parameters, sources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            aria-label="Search data explorer"
          />
        </div>
      </div>

      <Tabs defaultValue="sources">
        <TabsList>
          <TabsTrigger value="sources">Sources ({data.sources.length})</TabsTrigger>
          <TabsTrigger value="assumptions">Assumptions ({data.assumptions.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="sources" className="mt-4">
          <SourceDataTable sources={data.sources} searchQuery={searchQuery} />
        </TabsContent>
        <TabsContent value="assumptions" className="mt-4">
          <AssumptionsTable assumptions={data.assumptions} searchQuery={searchQuery} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
