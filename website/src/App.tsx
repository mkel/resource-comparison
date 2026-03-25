import { useEffect } from 'react'
import { useAppStore } from '@/store/app-store'
import { NavBar } from '@/components/layout/NavBar'
import { AppLayout } from '@/components/layout/AppLayout'
import { LoadingSpinner } from '@/components/shared/LoadingSpinner'
import { ErrorBanner } from '@/components/shared/ErrorBanner'
import { useUrlSync } from '@/hooks/useUrlSync'

export default function App() {
  const loadData = useAppStore((s) => s.loadData)
  const loadingState = useAppStore((s) => s.loadingState)
  const loadError = useAppStore((s) => s.loadError)

  useEffect(() => {
    loadData()
  }, [loadData])

  useUrlSync()

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <NavBar />

      {loadingState === 'loading' || loadingState === 'idle' ? (
        <div className="flex flex-1 items-center justify-center">
          <LoadingSpinner label="Loading data..." />
        </div>
      ) : loadingState === 'error' ? (
        <div className="mx-auto mt-8 w-full max-w-xl px-4">
          <ErrorBanner
            message={loadError ?? 'Failed to load data. Make sure the CSV files are present.'}
          />
        </div>
      ) : (
        <AppLayout />
      )}
    </div>
  )
}
