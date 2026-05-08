'use client'

import { useCallback, useState, type ReactNode } from 'react'
import { useDocuments } from '@/contexts/documents-context'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import { ACCEPTED_EXTENSIONS_DISPLAY, filterValidFiles } from '@/lib/file-constants'
import { HugeiconsIcon } from '@hugeicons/react'
import { Upload04Icon } from '@hugeicons/core-free-icons'

interface ChatDropzoneProps {
  children: ReactNode
}

export function ChatDropzone({ children }: ChatDropzoneProps) {
  const { addFiles } = useDocuments()
  const [isDragOver, setIsDragOver] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.currentTarget === e.target || !e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragOver(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(false)
    const droppedFiles = Array.from(e.dataTransfer.files)
    const { valid, rejected } = filterValidFiles(droppedFiles)
    if (rejected.length > 0) {
      toast.error(`Unsupported file${rejected.length > 1 ? 's' : ''}: ${rejected.map(f => f.name).join(', ')}`, {
        description: 'Accepted formats: DOCX, XLSX, XLS, CSV, TXT, PDF, PPTX',
      })
    }
    if (valid.length > 0) {
      addFiles(valid)
    }
  }, [addFiles])

  return (
    <div
      className="relative flex h-full flex-col"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {children}
      {isDragOver && (
        <div className={cn('absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm border-2 border-dashed border-primary')}>
          <div className="flex flex-col items-center gap-2 text-primary">
            <HugeiconsIcon icon={Upload04Icon} size={32} />
            <span className="text-sm font-medium">Drop files to upload</span>
            <span className="text-xs text-muted-foreground">{ACCEPTED_EXTENSIONS_DISPLAY}</span>
          </div>
        </div>
      )}
    </div>
  )
}
