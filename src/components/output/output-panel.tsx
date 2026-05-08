'use client'

import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { useChat } from '@/contexts/chat-context'
import { HugeiconsIcon } from '@hugeicons/react'
import { Analytics01Icon, Cancel01Icon } from '@hugeicons/core-free-icons'

interface OutputPanelProps {
  strategyBrief?: React.ReactNode
  slidePreview?: React.ReactNode
  rawData?: React.ReactNode
}

export function OutputPanel({ strategyBrief, slidePreview, rawData }: OutputPanelProps) {
  const { activeOutput, setActiveOutput, briefGenerated, slidesGenerated } = useChat()

  if (!activeOutput) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
        <HugeiconsIcon icon={Analytics01Icon} className="size-10 opacity-40" strokeWidth={1.5} />
        <p className="text-sm">No analysis yet</p>
        <p className="text-xs text-muted-foreground/60 max-w-[200px] text-center">
          Upload documents and ask for a strategy brief or slide deck to see results here.
        </p>
      </div>
    )
  }

  return (
    <Tabs
      value={activeOutput}
      onValueChange={(val) => setActiveOutput(val as 'brief' | 'slides' | 'data')}
      className="flex h-full flex-col"
    >
      <div className="flex items-center gap-2 mx-4 mt-3 shrink-0">
        <TabsList className="flex-1">
          <TabsTrigger
            value="brief"
            disabled={!briefGenerated}
            title={!briefGenerated ? 'Generate a strategy brief first' : undefined}
          >
            Strategy Brief
          </TabsTrigger>
          <TabsTrigger
            value="slides"
            disabled={!slidesGenerated}
            title={!slidesGenerated ? 'Create a slide deck first' : undefined}
          >
            Slide Preview
          </TabsTrigger>
          <TabsTrigger value="data">
            Raw Data
          </TabsTrigger>
        </TabsList>
        <Button
          size="icon"
          variant="ghost"
          className="size-7 shrink-0"
          onClick={() => setActiveOutput(null)}
          aria-label="Close output panel"
        >
          <HugeiconsIcon icon={Cancel01Icon} size={14} />
        </Button>
      </div>

      <TabsContent value="brief" className="min-h-0 flex-1">
        <ScrollArea className="h-full">
          <div className="p-4">{strategyBrief}</div>
        </ScrollArea>
      </TabsContent>

      <TabsContent value="slides" className="min-h-0 flex-1">
        <ScrollArea className="h-full">
          <div className="p-4">{slidePreview}</div>
        </ScrollArea>
      </TabsContent>

      <TabsContent value="data" className="min-h-0 flex-1">
        <ScrollArea className="h-full">
          <div className="p-4">{rawData}</div>
        </ScrollArea>
      </TabsContent>
    </Tabs>
  )
}
