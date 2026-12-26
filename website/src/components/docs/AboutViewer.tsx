import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAppStore } from '@/store/app-store'

function MarkdownDoc({ content, urlTransform }: { content: string; urlTransform?: (url: string) => string }) {
  return (
    <article className="prose prose-invert max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]} urlTransform={urlTransform}>
        {content}
      </ReactMarkdown>
    </article>
  )
}

function crossCheckUrlTransform(url: string): string {
  if (/^[\w-]+\.(png|jpg|jpeg|gif|svg|csv|ipynb)$/i.test(url)) {
    const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`
    return `${base}data/cross-check/${url}`
  }
  return url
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

The activities span many orders of magnitude of resource use. Per instance, the food items and car trips have a larger climate footprint and use more freshwater than any of the digital activities, from about twice as much to many thousands of times as much (central estimates). Energy does not compare as directly: for food and cars it is mostly primary energy, which includes losses in power plants and refineries, and for the digital activities it is electricity as used. Among digital activities, the range is also wide: uploading a photo costs a tiny fraction of what a flagship AI reasoning session uses, which in turn can rival a gaming or streaming session in CO₂e footprint.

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
        <TabsTrigger value="cross-check">Cross-check</TabsTrigger>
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

      <TabsContent value="cross-check">
        <MarkdownDoc content={data.crossCheckAnalysisDoc} />
        <hr className="my-10 border-white/20" />
        <h2 className="prose prose-invert mb-6 text-xl font-semibold text-white">Cross-check research</h2>
        <MarkdownDoc content={data.crossCheckResponseDoc} urlTransform={crossCheckUrlTransform} />
      </TabsContent>
    </Tabs>
  )
}
