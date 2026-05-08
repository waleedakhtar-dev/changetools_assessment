'use client'

import { createContext, useCallback, useContext, useState, ReactNode } from 'react'
import type { UploadedFile, ExtractedContent, SheetData } from '@/types'

interface DocumentsContextValue {
  files: UploadedFile[]
  extractedContent: ExtractedContent[]
  addFiles: (files: File[]) => void
  removeFile: (id: string) => void
  clearFiles: () => void
}

const DocumentsContext = createContext<DocumentsContextValue | null>(null)

async function parseFile(
  file: File,
  id: string,
  setFiles: React.Dispatch<React.SetStateAction<UploadedFile[]>>,
  setExtractedContent: React.Dispatch<React.SetStateAction<ExtractedContent[]>>
) {
  const name = file.name.toLowerCase()

  try {
    if (name.endsWith('.docx')) {
      const arrayBuffer = await file.arrayBuffer()
      const mammoth = await import('mammoth')
      const result = await mammoth.convertToHtml({ arrayBuffer })
      setExtractedContent(prev => [
        ...prev,
        { fileId: id, type: 'text', content: result.value }
      ])
      setFiles(prev =>
        prev.map(f => (f.id === id ? { ...f, status: 'ready' } : f))
      )
    } else if (name.endsWith('.xlsx') || name.endsWith('.xls')) {
      const arrayBuffer = await file.arrayBuffer()
      const XLSX = await import('xlsx')
      const workbook = XLSX.read(arrayBuffer, { type: 'array' })
      const sheets: SheetData[] = workbook.SheetNames.map(sheetName => {
        const sheet = workbook.Sheets[sheetName]
        const rows: (string | number)[][] = XLSX.utils.sheet_to_json(sheet, {
          header: 1,
          defval: ''
        }) as (string | number)[][]
        const headers = (rows[0] ?? []).map(h => String(h))
        const dataRows = rows.slice(1)
        return { name: sheetName, headers, rows: dataRows }
      })
      setExtractedContent(prev => [
        ...prev,
        { fileId: id, type: 'table', content: sheets }
      ])
      setFiles(prev =>
        prev.map(f => (f.id === id ? { ...f, status: 'ready' } : f))
      )
    } else {
      setFiles(prev =>
        prev.map(f => (f.id === id ? { ...f, status: 'ready' } : f))
      )
    }
  } catch {
    setFiles(prev =>
      prev.map(f => (f.id === id ? { ...f, status: 'error' } : f))
    )
  }
}

export function DocumentsProvider({ children }: { children: ReactNode }) {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [extractedContent, setExtractedContent] = useState<ExtractedContent[]>([])

  const addFiles = useCallback((incoming: File[]) => {
    const newFiles: UploadedFile[] = incoming.map(file => ({
      id: crypto.randomUUID(),
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'parsing'
    }))
    setFiles(prev => [...prev, ...newFiles])
    for (const uploadedFile of newFiles) {
      parseFile(uploadedFile.file, uploadedFile.id, setFiles, setExtractedContent)
    }
  }, [])

  const removeFile = useCallback((id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id))
    setExtractedContent(prev => prev.filter(c => c.fileId !== id))
  }, [])

  const clearFiles = useCallback(() => {
    setFiles([])
    setExtractedContent([])
  }, [])

  return (
    <DocumentsContext.Provider value={{ files, extractedContent, addFiles, removeFile, clearFiles }}>
      {children}
    </DocumentsContext.Provider>
  )
}

export function useDocuments(): DocumentsContextValue {
  const ctx = useContext(DocumentsContext)
  if (!ctx) throw new Error('useDocuments must be used within a DocumentsProvider')
  return ctx
}
