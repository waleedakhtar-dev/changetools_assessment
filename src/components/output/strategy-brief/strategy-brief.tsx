'use client'

import { useState, useCallback, useRef } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { ExecutiveSummary } from './executive-summary'
import { RisksTable } from './risks-table'
import { StakeholdersTable } from './stakeholders-table'
import { KPIsSection } from './kpis-section'
import { ActionsList } from './actions-list'
import { EvidenceList } from './evidence-list'
import { BriefExportButton } from './brief-export-button'
import { mockStrategyBrief } from '@/data/mock-strategy-brief'

const ALL_SECTIONS = ['summary', 'risks', 'stakeholders', 'kpis', 'actions', 'evidence']

export function StrategyBrief() {
  const brief = mockStrategyBrief
  const [openSections, setOpenSections] = useState<string[]>(['summary'])
  const savedSections = useRef<string[]>([])

  const handleExport = useCallback(() => {
    savedSections.current = openSections
    setOpenSections(ALL_SECTIONS)

    const restore = () => {
      setOpenSections(savedSections.current)
      window.removeEventListener('afterprint', restore)
    }
    window.addEventListener('afterprint', restore)

    setTimeout(() => window.print(), 100)
  }, [openSections])

  return (
    <div className="flex flex-col gap-4" data-print-area>
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Strategy Brief
        </h2>
        <BriefExportButton onExport={handleExport} />
      </div>

      <Accordion multiple value={openSections} onValueChange={(val: string[]) => setOpenSections(val)}>
        <AccordionItem value="summary">
          <AccordionTrigger>Executive Summary</AccordionTrigger>
          <AccordionContent>
            <ExecutiveSummary
              summary={brief.executiveSummary}
              confidence={brief.confidence}
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="risks">
          <AccordionTrigger>Risks ({brief.risks.length})</AccordionTrigger>
          <AccordionContent>
            <RisksTable risks={brief.risks} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="stakeholders">
          <AccordionTrigger>Stakeholder Insights ({brief.stakeholders.length})</AccordionTrigger>
          <AccordionContent>
            <StakeholdersTable stakeholders={brief.stakeholders} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="kpis">
          <AccordionTrigger>KPIs &amp; Metrics ({brief.kpis.length})</AccordionTrigger>
          <AccordionContent>
            <KPIsSection kpis={brief.kpis} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="actions">
          <AccordionTrigger>Recommended Actions ({brief.actions.length})</AccordionTrigger>
          <AccordionContent>
            <ActionsList actions={brief.actions} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="evidence">
          <AccordionTrigger>Supporting Evidence ({brief.evidence.length})</AccordionTrigger>
          <AccordionContent>
            <EvidenceList evidence={brief.evidence} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
