export const ACCEPTED_EXTENSIONS = ['docx', 'xlsx', 'xls', 'csv', 'txt', 'pdf', 'pptx'] as const

export const ACCEPTED_EXTENSIONS_STRING = ACCEPTED_EXTENSIONS.map(e => `.${e}`).join(',')

export const ACCEPTED_EXTENSIONS_DISPLAY = ACCEPTED_EXTENSIONS.map(e => e.toUpperCase()).join(', ')

export function isFileAccepted(fileName: string): boolean {
  const ext = fileName.split('.').pop()?.toLowerCase() ?? ''
  return (ACCEPTED_EXTENSIONS as readonly string[]).includes(ext)
}

export function filterValidFiles(files: File[]): { valid: File[]; rejected: File[] } {
  const valid: File[] = []
  const rejected: File[] = []
  for (const file of files) {
    if (isFileAccepted(file.name)) {
      valid.push(file)
    } else {
      rejected.push(file)
    }
  }
  return { valid, rejected }
}
