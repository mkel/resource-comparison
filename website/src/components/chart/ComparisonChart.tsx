import { useState, useRef } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ErrorBar,
  ResponsiveContainer,
} from 'recharts'
import type { ChartDataPoint } from '@/types'
import { getCategoryColor } from './categoryColors'
import { useAppStore } from '@/store/app-store'

interface ComparisonChartProps {
  data: ChartDataPoint[]
}

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{ payload: ChartDataPoint }>
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="rounded-md border bg-popover p-3 text-sm shadow-md">
      <p className="font-semibold">{d.label}</p>
      <p className="mt-1 text-muted-foreground">
        Central: <span className="font-mono text-foreground">{d.central.toFixed(3)}</span>{' '}
        {d.unit}
      </p>
      <p className="text-muted-foreground">
        Range:{' '}
        <span className="font-mono text-foreground">
          {d.low.toFixed(3)} – {d.high.toFixed(3)}
        </span>
      </p>
      <p className="text-muted-foreground capitalize">
        Confidence: {d.confidence.replace('_', ' ')}
      </p>
    </div>
  )
}

/** Wrap label text into lines fitting within maxChars characters. */
function wrapLabel(text: string, maxChars: number): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (candidate.length <= maxChars) {
      current = candidate
    } else {
      if (current) lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)
  return lines
}

// At 9px font, ~11 chars fit in 68px
const CHARS_PER_LINE = 11
const LINE_HEIGHT = 11 // px between tspan baselines

interface ExpandInfo {
  label: string
  rect: DOMRect
}

interface YAxisTickProps {
  x?: number
  y?: number
  payload?: { value: string }
  onExpand?: (info: ExpandInfo) => void
  onCollapse?: () => void
  onSelect?: (label: string) => void
}

function YAxisTick({ x = 0, y = 0, payload, onExpand, onCollapse, onSelect }: YAxisTickProps) {
  const textRef = useRef<SVGTextElement>(null)
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const label = payload?.value ?? ''
  const lines = wrapLabel(label, CHARS_PER_LINE)
  const totalHeight = lines.length * LINE_HEIGHT
  const startY = y - totalHeight / 2 + LINE_HEIGHT / 2

  const fireExpand = () => {
    if (textRef.current && onExpand) {
      onExpand({ label, rect: textRef.current.getBoundingClientRect() })
    }
  }

  const handleTouchStart = () => {
    longPressTimer.current = setTimeout(fireExpand, 350)
  }

  const handleTouchEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current)
      longPressTimer.current = null
    }
    onCollapse?.()
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(label)
    }
  }

  return (
    <g>
      <text
        ref={textRef}
        x={x}
        textAnchor="end"
        fontSize={9}
        fill="currentColor"
        className="fill-muted-foreground"
        style={{ cursor: 'pointer', userSelect: 'none' }}
        role="button"
        tabIndex={0}
        aria-label={`Show details: ${label}`}
        onClick={() => onSelect?.(label)}
        onKeyDown={handleKeyDown}
        onMouseEnter={fireExpand}
        onMouseLeave={() => onCollapse?.()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        {lines.map((line, i) => (
          <tspan key={i} x={x} y={startY + i * LINE_HEIGHT}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  )
}

export function ComparisonChart({ data }: ComparisonChartProps) {
  const logScale = useAppStore((s) => s.logScale)
  const setSelectedActivity = useAppStore((s) => s.setSelectedActivity)
  const activeMetric = useAppStore((s) => s.activeMetric)

  const [expandedTick, setExpandedTick] = useState<ExpandInfo | null>(null)

  const METRIC_LABELS: Record<string, string> = {
    co2e_g: 'CO\u2082e (g)',
    energy_wh: 'Energy (Wh)',
    water_l: 'Water (L)',
  }

  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        No activities to display. Adjust your filters.
      </div>
    )
  }

  const chartHeight = Math.max(300, data.length * 72)

  return (
    <>
      <ResponsiveContainer width="100%" height={chartHeight}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 4, right: 40, left: 8, bottom: 4 }}
          onClick={(e) => {
            if (e?.activePayload?.[0]) {
              const point = e.activePayload[0].payload as ChartDataPoint
              setSelectedActivity(point.activity_id)
            }
          }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#2d3a50" />
          <XAxis
            type="number"
            scale={logScale ? 'log' : 'linear'}
            domain={logScale ? ['auto', 'auto'] : [0, 'auto']}
            allowDataOverflow={logScale}
            tickFormatter={(v: number) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v))}
            tick={{ fill: '#8897af', fontSize: 11 }}
            label={{
              value: METRIC_LABELS[activeMetric] ?? activeMetric,
              position: 'insideBottom',
              offset: -4,
              style: { fontSize: 12, fill: '#8897af' },
            }}
          />
          <YAxis
            type="category"
            dataKey="label"
            width={70}
            tick={
              <YAxisTick
                onExpand={(info) => setExpandedTick(info)}
                onCollapse={() => setExpandedTick(null)}
                onSelect={(label) => {
                  const point = data.find((d) => d.label === label)
                  if (point) setSelectedActivity(point.activity_id)
                }}
              />
            }
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
          <Bar
            dataKey="central"
            isAnimationActive={false}
            cursor="pointer"
            radius={[0, 3, 3, 0]}
          >
            {data.map((entry) => (
              <Cell
                key={entry.activity_id}
                fill={getCategoryColor(entry.category)}
                fillOpacity={0.85}
              />
            ))}
            <ErrorBar
              dataKey={(d: ChartDataPoint) => [d.errorLow, d.errorHigh]}
              width={4}
              strokeWidth={2}
              stroke="#cbd5e1"
              direction="x"
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Hover popup rendered outside SVG to avoid z-order issues */}
      {expandedTick && (
        <div
          className="pointer-events-none fixed z-50 rounded-md border bg-popover px-3 py-1.5 text-sm font-medium text-foreground shadow-md"
          style={{
            left: expandedTick.rect.right + 8,
            top: expandedTick.rect.top + expandedTick.rect.height / 2,
            transform: 'translateY(-50%)',
          }}
        >
          {expandedTick.label}
        </div>
      )}

      {/* Screen-reader accessible table */}
      <table className="sr-only" aria-label="Chart data">
        <thead>
          <tr>
            <th scope="col">Activity</th>
            <th scope="col">Central value</th>
            <th scope="col">Low</th>
            <th scope="col">High</th>
            <th scope="col">Unit</th>
            <th scope="col">Confidence</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.activity_id}>
              <td>{d.label}</td>
              <td>{d.central}</td>
              <td>{d.low}</td>
              <td>{d.high}</td>
              <td>{d.unit}</td>
              <td>{d.confidence}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
