'use client'

import DOMPurify from 'dompurify'
import { useDocuments } from '@/contexts/documents-context'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { SheetData } from '@/types'
import { HugeiconsIcon } from '@hugeicons/react'
import { AiFileIcon } from '@hugeicons/core-free-icons'

function FileTypeBadge({ name }: { name: string }) {
  const ext = name.split('.').pop()?.toUpperCase() ?? 'FILE'
  return (
    <Badge variant="outline" className="text-xs">
      {ext}
    </Badge>
  )
}

function SheetTable({ sheet }: { sheet: SheetData }) {
  const displayRows = sheet.rows.slice(0, 20)
  return (
    <div className="mt-2">
      <p className="mb-1 text-xs font-semibold text-muted-foreground">
        Sheet: {sheet.name}
        {sheet.rows.length > 20 && (
          <span className="ml-1 text-xs font-normal">(showing 20 of {sheet.rows.length} rows)</span>
        )}
      </p>
      <Table>
        <TableHeader>
          <TableRow>
            {sheet.headers.map((h, i) => (
              <TableHead key={i}>{h}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {displayRows.map((row, ri) => (
            <TableRow key={ri}>
              {sheet.headers.map((_, ci) => (
                <TableCell key={ci}>{String(row[ci] ?? '')}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export function RawDataTab() {
  const { files, extractedContent } = useDocuments()

  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted-foreground">
        <HugeiconsIcon icon={AiFileIcon} className="size-10 opacity-40" strokeWidth={1.5} />
        <p className="text-sm">No files uploaded yet</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {files.map(file => {
        const extracted = extractedContent.find(c => c.fileId === file.id)

        return (
          <Card key={file.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm">{file.name}</span>
                <FileTypeBadge name={file.name} />
              </div>
            </CardHeader>
            <CardContent>
              {!extracted && (
                <p className="text-sm text-muted-foreground">No extractable content</p>
              )}

              {extracted?.type === 'text' && typeof extracted.content === 'string' && (
                <div
                  className="prose prose-sm dark:prose-invert max-w-none overflow-auto text-sm"
                  dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(extracted.content) }}
                />
              )}

              {extracted?.type === 'table' && Array.isArray(extracted.content) && (
                <div className="flex flex-col gap-4">
                  {(extracted.content as SheetData[]).map((sheet, i) => (
                    <SheetTable key={i} sheet={sheet} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
