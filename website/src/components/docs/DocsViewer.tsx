import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useAppStore } from '@/store/app-store'

export function DocsViewer() {
  const data = useAppStore((s) => s.data)

  if (!data) return null

  return (
    <article className="prose prose-invert max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.scopeDoc}</ReactMarkdown>
    </article>
  )
}
