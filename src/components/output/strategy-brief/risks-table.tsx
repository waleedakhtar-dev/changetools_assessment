'use client'

import { Fragment, useState } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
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
import { severityBadgeClass } from '@/lib/badge-variants'
import type { Risk } from '@/types'

const severityOrder: Record<string, number> = { High: 3, Medium: 2, Low: 1 }

const columnHelper = createColumnHelper<Risk>()

const columns = [
  columnHelper.accessor('risk', {
    header: 'Risk',
    cell: info => <span className="font-medium">{info.getValue()}</span>,
    enableSorting: false,
  }),
  columnHelper.accessor('severity', {
    header: 'Severity',
    cell: info => (
      <Badge variant="outline" className={severityBadgeClass(info.getValue())}>
        {info.getValue()}
      </Badge>
    ),
    sortingFn: (rowA, rowB) =>
      (severityOrder[rowA.getValue('severity') as string] ?? 0) -
      (severityOrder[rowB.getValue('severity') as string] ?? 0),
  }),
  columnHelper.accessor('likelihood', {
    header: 'Likelihood',
    cell: info => <span>{info.getValue()}%</span>,
  }),
  columnHelper.accessor('impact', {
    header: 'Impact',
    cell: info => (
      <Badge variant="outline" className={severityBadgeClass(info.getValue())}>
        {info.getValue()}
      </Badge>
    ),
    enableSorting: false,
  }),
  columnHelper.accessor('mitigation', {
    header: 'Mitigation',
    cell: info => (
      <span className="max-w-[200px] truncate block">{info.getValue()}</span>
    ),
    enableSorting: false,
  }),
]

interface RisksTableProps {
  risks: Risk[]
}

export function RisksTable({ risks }: RisksTableProps) {
  const [sorting, setSorting] = useState<SortingState>([{ id: 'severity', desc: true }])
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const table = useReactTable({
    data: risks,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map(hg => (
            <TableRow key={hg.id}>
              {hg.headers.map(header => {
                const canSort = header.column.getCanSort()
                const sortDir = header.column.getIsSorted()
                return (
                  <TableHead
                    key={header.id}
                    aria-sort={
                      sortDir === 'asc' ? 'ascending' : sortDir === 'desc' ? 'descending' : undefined
                    }
                    className={canSort ? 'cursor-pointer select-none' : undefined}
                    onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {sortDir === 'asc' ? ' ↑' : sortDir === 'desc' ? ' ↓' : null}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map(row => {
            const isExpanded = expandedId === row.original.id
            return (
              <Fragment key={row.id}>
                <TableRow
                  className="cursor-pointer hover:bg-muted/50 transition-colors"
                  tabIndex={0}
                  role="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedId(isExpanded ? null : row.original.id)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setExpandedId(isExpanded ? null : row.original.id)
                    }
                  }}
                >
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
                {isExpanded && (
                  <TableRow key={`${row.id}-expanded`} className="bg-muted/30">
                    <TableCell colSpan={columns.length} className="whitespace-normal">
                      <div className="flex flex-col gap-2 py-2">
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Full Mitigation</span>
                          <p className="mt-1 text-sm">{row.original.mitigation}</p>
                        </div>
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Evidence</span>
                          <blockquote className="mt-1 border-l-2 border-primary/40 pl-3 text-sm italic text-muted-foreground">
                            {row.original.evidence}
                          </blockquote>
                        </div>
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Source</span>
                          <p className="mt-1 text-xs text-muted-foreground">{row.original.source}</p>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
