import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAppStore } from '@/store/app-store'

function MarkdownDoc({ content }: { content: string }) {
  return (
    <article className="prose prose-invert max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </article>
  )
}

const OVERVIEW_CONTENT = `
# About This Project

This project estimates and compares resource use — energy consumption, climate footprint (CO₂e), and freshwater consumption — across a set of everyday activities. The activities span AI tools, social media, transportation, video streaming, food and beverage, and gaming.

## What it measures

Every estimate covers not just what the user directly consumes, but all the hidden upstream and backend costs that can realistically be attributed to the activity: server inference, data center overhead, network transmission, recommendation and ad-tech machinery, upstream fuel production, agricultural supply chains, and more.

The goal is an honest, internally consistent comparison — not a perfect life-cycle assessment, but a realistic one.

## How it works

Three hand-curated input files — activities, source data, and assumptions — feed a Jupyter notebook that computes all estimates programmatically. Every number in the results traces back to a primary source or an explicit assumption entry.

All results carry low/central/high ranges and confidence levels. Where data is scarce or methodology uncertain, the range is wide and confidence is noted accordingly.

## What the results show

The activities span many orders of magnitude of resource use. Food and physical transport dominate all digital activities by large margins. Among digital activities, the range is also wide: uploading a photo costs a tiny fraction of what a flagship AI reasoning session uses, which in turn can rival a gaming or streaming session in CO₂e footprint.

Uncertainty is real and explicit — some activities are well-characterised, others are poorly constrained by available public data.

## Data caveat

Research and implementation were done by Claude Code. The data has not been independently verified by a human expert. Contributions to data verification are welcome.
`

export function AboutViewer() {
  const data = useAppStore((s) => s.data)

  if (!data) return null

  return (
    <Tabs defaultValue="overview">
      <TabsList className="mb-6">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="results">Results</TabsTrigger>
        <TabsTrigger value="specification">Specification</TabsTrigger>
      </TabsList>

      <TabsContent value="overview">
        <MarkdownDoc content={OVERVIEW_CONTENT} />
      </TabsContent>

      <TabsContent value="results">
        <MarkdownDoc content={data.reportDoc} />
      </TabsContent>

      <TabsContent value="specification">
        <MarkdownDoc content={data.scopeDoc} />
      </TabsContent>
    </Tabs>
  )
}
