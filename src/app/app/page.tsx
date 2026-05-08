'use client'

import { useState } from 'react'
import { DocumentsProvider } from '@/contexts/documents-context'
import { ChatProvider } from '@/contexts/chat-context'
import { BrandingProvider } from '@/contexts/branding-context'
import { AppLayout } from '@/components/layout/app-layout'
import { ChatView } from '@/components/chat/chat-view'
import { OutputPanel } from '@/components/output/output-panel'
import { StrategyBrief } from '@/components/output/strategy-brief/strategy-brief'
import { SlidePreview } from '@/components/output/slides/slide-preview'
import { RawDataTab } from '@/components/output/raw-data/raw-data-tab'
import { BrandingSheet } from '@/components/branding/branding-sheet'

export default function AppPage() {
  const [brandingOpen, setBrandingOpen] = useState(false)

  return (
    <DocumentsProvider>
      <ChatProvider>
        <BrandingProvider>
          <main id="main-content" tabIndex={-1}>
            <AppLayout
              chatView={<ChatView />}
              outputPanel={
                <OutputPanel
                  strategyBrief={<StrategyBrief />}
                  slidePreview={<SlidePreview />}
                  rawData={<RawDataTab />}
                />
              }
              onBrandingClick={() => setBrandingOpen(true)}
            />
          </main>
          <BrandingSheet open={brandingOpen} onOpenChange={setBrandingOpen} />
        </BrandingProvider>
      </ChatProvider>
    </DocumentsProvider>
  )
}
