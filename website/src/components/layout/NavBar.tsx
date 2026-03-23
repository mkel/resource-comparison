import { useAppStore } from '@/store/app-store'
import type { ActiveView } from '@/types'
import { cn } from '@/lib/utils'
import { BarChart3, Database, FileText } from 'lucide-react'

const NAV_ITEMS: { view: ActiveView; label: string; icon: React.ReactNode }[] = [
  { view: 'chart', label: 'Compare', icon: <BarChart3 className="h-4 w-4" aria-hidden="true" /> },
  { view: 'explorer', label: 'Data', icon: <Database className="h-4 w-4" aria-hidden="true" /> },
  { view: 'about', label: 'About', icon: <FileText className="h-4 w-4" aria-hidden="true" /> },
]

export function NavBar() {
  const activeView = useAppStore((s) => s.activeView)
  const setActiveView = useAppStore((s) => s.setActiveView)

  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold tracking-tight">Resource Comparison</span>
          <span className="hidden text-xs text-muted-foreground sm:inline">
            Environmental impact of digital activities
          </span>
        </div>

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-1" role="list">
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.view
              return (
                <li key={item.view}>
                  <button
                    type="button"
                    onClick={() => setActiveView(item.view)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                      active
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    )}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
