'use client'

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
import { influenceBadgeClass, sentimentBadgeClass } from '@/lib/badge-variants'
import type { Stakeholder } from '@/types'

const columnHelper = createColumnHelper<Stakeholder>()

const columns = [
  columnHelper.accessor('group', {
    header: 'Stakeholder Group',
    cell: info => <span className="font-bold">{info.getValue()}</span>,
  }),
  columnHelper.accessor('influence', {
    header: 'Influence',
    cell: info => (
      <Badge variant="outline" className={influenceBadgeClass(info.getValue())}>
        {info.getValue()}
      </Badge>
    ),
  }),
  columnHelper.accessor('sentiment', {
    header: 'Sentiment',
    cell: info => (
      <Badge variant="outline" className={sentimentBadgeClass(info.getValue())}>
        {info.getValue()}
      </Badge>
    ),
  }),
  columnHelper.accessor('concerns', {
    header: 'Key Concerns',
    cell: info => <span className="text-sm">{info.getValue()}</span>,
  }),
  columnHelper.accessor('approach', {
    header: 'Recommended Approach',
    cell: info => <span className="text-sm">{info.getValue()}</span>,
  }),
]

interface StakeholdersTableProps {
  stakeholders: Stakeholder[]
}

export function StakeholdersTable({ stakeholders }: StakeholdersTableProps) {
  const table = useReactTable({
    data: stakeholders,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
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
              <TableCell key={cell.id} className="whitespace-normal">
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
    </div>
  )
}
