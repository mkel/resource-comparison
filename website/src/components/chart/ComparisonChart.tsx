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
import { CATEGORY_COLORS } from './categoryColors'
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
      <p className="text-muted-foreground capitalize">Confidence: {d.confidence.replace('_', ' ')}</p>
    </div>
  )
}

export function ComparisonChart({ data }: ComparisonChartProps) {
  const logScale = useAppStore((s) => s.logScale)
  const setSelectedActivity = useAppStore((s) => s.setSelectedActivity)

  const activeMetric = useAppStore((s) => s.activeMetric)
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

  const chartHeight = Math.max(300, data.length * 48)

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
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis
            type="number"
            scale={logScale ? 'log' : 'linear'}
            domain={logScale ? ['auto', 'auto'] : [0, 'auto']}
            allowDataOverflow={logScale}
            tickFormatter={(v: number) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v))}
            label={{
              value: METRIC_LABELS[activeMetric] ?? activeMetric,
              position: 'insideBottom',
              offset: -4,
              style: { fontSize: 12 },
            }}
          />
          <YAxis
            type="category"
            dataKey="label"
            width={220}
            tick={{ fontSize: 12 }}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="central"
            isAnimationActive={false}
            cursor="pointer"
            radius={[0, 3, 3, 0]}
          >
            {data.map((entry) => (
              <Cell
                key={entry.activity_id}
                fill={CATEGORY_COLORS[entry.category]}
                fillOpacity={0.85}
              />
            ))}
            <ErrorBar
              dataKey="errorHigh"
              width={4}
              strokeWidth={2}
              stroke="#374151"
              direction="x"
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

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
