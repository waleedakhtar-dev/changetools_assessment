'use client'

import { Button } from '@/components/ui/button'
import { HugeiconsIcon } from '@hugeicons/react'
import { PrinterIcon } from '@hugeicons/core-free-icons'

interface BriefExportButtonProps {
  onExport: () => void
}

export function BriefExportButton({ onExport }: BriefExportButtonProps) {
  return (
    <Button variant="outline" size="sm" className="gap-2" onClick={onExport}>
      <HugeiconsIcon icon={PrinterIcon} size={14} />
      Export
    </Button>
  )
}
