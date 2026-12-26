import { ExternalLink } from 'lucide-react'
import type { SourceDatum } from '@/types'
import { cn } from '@/lib/utils'

const TIER_CONFIG: Record<string, { label: string; className: string }> = {
  official_doc: { label: 'Official doc', className: 'bg-blue-100 text-blue-800 border-blue-200' },
  academic_paper: { label: 'Academic', className: 'bg-purple-100 text-purple-800 border-purple-200' },
  industry_report: {
    label: 'Industry report',
    className: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  },
  sustainability_report: {
    label: 'Sustainability report',
    className: 'bg-green-100 text-green-800 border-green-200',
  },
  engineering_doc: {
    label: 'Engineering doc',
    className: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  },
  secondary_commentary: {
    label: 'Secondary',
    className: 'bg-gray-100 text-gray-800 border-gray-200',
  },
}

interface SourceCardProps {
  source: SourceDatum
  isShared?: boolean
}

export function SourceCard({ source, isShared }: SourceCardProps) {
  const tierConfig = TIER_CONFIG[source.quality_tier] ?? {
    label: source.quality_tier,
    className: 'bg-gray-100 text-gray-800 border-gray-200',
  }

  const truncatedText =
    source.extracted_text && source.extracted_text.length > 200
      ? `${source.extracted_text.slice(0, 200)}…`
      : source.extracted_text

  return (
    <div className="rounded-md border bg-muted/30 p-3 text-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="font-medium leading-tight">{source.source_title}</p>
            {isShared && (
              <span className="shrink-0 rounded-full border border-slate-300 bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                Shared
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {source.source_author}
            {source.source_year ? ` · ${source.source_year}` : ''}
          </p>
        </div>
        <span
          className={cn(
            'shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold',
            tierConfig.className
          )}
        >
          {tierConfig.label}
        </span>
      </div>

      {source.parameter_name && (
        <p className="mt-2 text-xs">
          <span className="text-muted-foreground">Parameter: </span>
          <span className="font-mono">{source.parameter_name}</span>
          {source.value_numeric != null && (
            <span className="text-muted-foreground">
              {' '}
              = {source.value_numeric} {source.unit_original}
            </span>
          )}
        </p>
      )}

      {truncatedText && (
        <p className="mt-2 text-xs italic text-muted-foreground">&ldquo;{truncatedText}&rdquo;</p>
      )}

      {source.source_locator && (
        <a
          href={source.source_locator}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
        >
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
          View source
        </a>
      )}
    </div>
  )
}
