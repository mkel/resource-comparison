import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

// Test the markdown rendering directly (DocsViewer wraps ReactMarkdown + store)
function MarkdownRenderer({ content }: { content: string }) {
  return (
    <article className="prose prose-slate">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </article>
  )
}

describe('Markdown rendering', () => {
  it('renders h1 heading', () => {
    render(<MarkdownRenderer content="# Hello World" />)
    expect(screen.getByRole('heading', { level: 1, name: 'Hello World' })).toBeInTheDocument()
  })

  it('renders h2 heading', () => {
    render(<MarkdownRenderer content="## Section Title" />)
    expect(screen.getByRole('heading', { level: 2, name: 'Section Title' })).toBeInTheDocument()
  })

  it('renders paragraphs', () => {
    render(<MarkdownRenderer content="This is a paragraph of text." />)
    expect(screen.getByText('This is a paragraph of text.')).toBeInTheDocument()
  })

  it('renders GFM tables', () => {
    const md = `| A | B |\n|---|---|\n| 1 | 2 |`
    render(<MarkdownRenderer content={md} />)
    expect(screen.getByRole('table')).toBeInTheDocument()
  })

  it('renders multiple headings in correct hierarchy', () => {
    const md = `# Title\n\n## Subtitle\n\n### Sub-section`
    render(<MarkdownRenderer content={md} />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
  })

  it('renders bold and italic text via GFM', () => {
    render(<MarkdownRenderer content="**bold** and _italic_" />)
    expect(screen.getByText('bold').tagName).toBe('STRONG')
    expect(screen.getByText('italic').tagName).toBe('EM')
  })
})
