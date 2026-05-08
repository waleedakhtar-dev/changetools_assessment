'use client'

import { useMemo } from 'react'
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts'
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { statusBadgeClass } from '@/lib/badge-variants'
import type { KPI } from '@/types'

const columnHelper = createColumnHelper<KPI>()

const STATUS_COLORS: Record<string, string> = {
  'on-track': '#16a34a',
  'at-risk': '#d97706',
  'off-track': '#dc2626',
}

const STATUS_LABELS: Record<string, string> = {
  'on-track': 'On Track',
  'at-risk': 'At Risk',
  'off-track': 'Off Track',
}


interface KPIsSectionProps {
  kpis: KPI[]
}

function TinySparkline({ trend }: { trend: number[] }) {
  const data = trend.map((v, i) => ({ i, v }))
  return (
    <LineChart width={60} height={24} data={data}>
      <Line type="monotone" dataKey="v" dot={false} strokeWidth={1.5} stroke="var(--muted-foreground)" />
    </LineChart>
  )
}

const columns = [
  columnHelper.accessor('name', {
    header: 'KPI Name',
    cell: info => <span className="font-medium">{info.getValue()}</span>,
  }),
  columnHelper.accessor('current', {
    header: 'Current',
    cell: info => <span>{info.getValue()}{info.row.original.unit}</span>,
  }),
  columnHelper.accessor('target', {
    header: 'Target',
    cell: info => <span>{info.getValue()}{info.row.original.unit}</span>,
  }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: info => (
      <Badge variant="outline" className={statusBadgeClass(info.getValue())}>
        {STATUS_LABELS[info.getValue()]}
      </Badge>
    ),
  }),
  columnHelper.accessor('trend', {
    header: 'Trend',
    cell: info => <TinySparkline trend={info.getValue()} />,
  }),
]

export function KPIsSection({ kpis }: KPIsSectionProps) {
  const { barData } = useMemo(() => {
    const counts = kpis.reduce(
      (acc, kpi) => {
        acc[kpi.status] = (acc[kpi.status] ?? 0) + 1
        return acc
      },
      {} as Record<string, number>
    )

    const barData = [
      { name: 'On Track', count: counts['on-track'] ?? 0, fill: STATUS_COLORS['on-track'] },
      { name: 'At Risk', count: counts['at-risk'] ?? 0, fill: STATUS_COLORS['at-risk'] },
      { name: 'Off Track', count: counts['off-track'] ?? 0, fill: STATUS_COLORS['off-track'] },
    ]

    return { counts, barData }
  }, [kpis])

  const table = useReactTable({
    data: kpis,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData} barCategoryGap="30%">
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {barData.map((entry, index) => (
                <Cell key={index} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(hg => (
              <TableRow key={hg.id}>
                {hg.headers.map(header => (
                  <TableHead key={header.id}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map(row => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map(cell => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
