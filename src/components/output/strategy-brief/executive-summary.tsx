'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts'
import { Badge } from '@/components/ui/badge'
import { confidenceBadgeClass } from '@/lib/badge-variants'
import { cn } from '@/lib/utils'

interface ExecutiveSummaryProps {
  summary: string
  confidence: number
}

export function ExecutiveSummary({ summary, confidence }: ExecutiveSummaryProps) {
  const badge = confidenceBadgeClass(confidence)
  const chartData = [{ value: confidence, fill: 'currentColor' }]

  return (
    <div className="flex gap-6">
      <div className="min-w-0 flex-1 prose prose-sm dark:prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {summary}
        </ReactMarkdown>
      </div>

      <div className="flex shrink-0 flex-col items-center gap-2">
        <div className={cn(
          'size-28',
          confidence >= 80 ? 'text-green-600 dark:text-green-400' : confidence >= 60 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'
        )}>
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="65%"
              outerRadius="95%"
              startAngle={90}
              endAngle={-270}
              data={chartData}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar
                dataKey="value"
                cornerRadius={8}
                background={{ fill: 'var(--muted)' }}
              />
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-foreground text-lg font-bold"
                fontSize={18}
                fontWeight={700}
              >
                {confidence}%
              </text>
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <Badge variant="outline" className={badge.className}>
          {badge.label}
        </Badge>
      </div>
    </div>
  )
}
