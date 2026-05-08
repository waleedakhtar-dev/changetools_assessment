'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import type { Evidence } from '@/types'

interface EvidenceListProps {
  evidence: Evidence[]
}

export function EvidenceList({ evidence }: EvidenceListProps) {
  return (
    <Accordion multiple defaultValue={[]}>
      {evidence.map(item => (
        <AccordionItem key={item.id} value={String(item.id)}>
          <AccordionTrigger>
            <span className="truncate italic text-sm text-muted-foreground">
              &ldquo;{item.quote.length > 80 ? item.quote.slice(0, 80) + '…' : item.quote}&rdquo;
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              <blockquote className="border-l-4 border-primary/30 pl-4 italic text-sm">
                {item.quote}
              </blockquote>
              <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                <span><strong>Source:</strong> {item.source}</span>
                <span><strong>Supports:</strong> {item.supports}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
