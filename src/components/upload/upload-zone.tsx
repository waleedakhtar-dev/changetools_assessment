'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { useDocuments } from '@/contexts/documents-context'
import { cn } from '@/lib/utils'
import { HugeiconsIcon } from '@hugeicons/react'
import { Upload04Icon, ArrowDown01Icon, ArrowUp01Icon } from '@hugeicons/core-free-icons'

const ACCEPTED = {
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
  'application/pdf': ['.pdf'],
  'text/plain': ['.txt'],
}

export function UploadZone() {
  const { files, addFiles } = useDocuments()
  const [collapsed, setCollapsed] = useState(false)
  const hasFiles = files.length > 0

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted.length > 0) {
      addFiles(accepted)
    }
  }, [addFiles])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED,
    multiple: true,
  })

  if (hasFiles && collapsed) {
    return (
      <div className="border-b border-border p-3">
        <button
          onClick={() => setCollapsed(false)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-full"
        >
          <HugeiconsIcon icon={ArrowDown01Icon} size={14} />
          <span>{files.length} file{files.length > 1 ? 's' : ''} uploaded</span>
        </button>
      </div>
    )
  }

  return (
    <div className="border-b border-border p-3 space-y-3">
      <div
        {...getRootProps()}
        role="button"
        tabIndex={0}
        aria-label="Upload documents"
        aria-describedby="upload-hint"
        className={cn(
          'border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors',
          isDragActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
        )}
      >
        <input {...getInputProps()} />
        <HugeiconsIcon icon={Upload04Icon} size={24} className="mx-auto text-muted-foreground mb-2" />
        <p className="text-sm text-muted-foreground">
          {isDragActive ? 'Drop files here...' : 'Drop files or click to browse'}
        </p>
        <p id="upload-hint" className="text-xs text-muted-foreground mt-1">DOCX, XLSX, PPTX, PDF, TXT</p>
      </div>

      {hasFiles && (
        <>
          <div className="flex flex-wrap gap-2">
            {files.map(f => (
              <span key={f.id} className="text-xs bg-muted px-2 py-1 rounded">{f.name}</span>
            ))}
          </div>
          <button
            onClick={() => setCollapsed(true)}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <HugeiconsIcon icon={ArrowUp01Icon} size={12} />
            Collapse
          </button>
        </>
      )}
    </div>
  )
}
