'use client'

import { useRef, useEffect } from 'react'
import { useChat } from '@/contexts/chat-context'
import { useIsMobile, useMediaQuery } from '@/hooks/use-mobile'
import { TopBar } from './top-bar'
import { MobileTabBar } from './mobile-tab-bar'

interface AppLayoutProps {
  chatView: React.ReactNode
  outputPanel: React.ReactNode
  onBrandingClick: () => void
}

export function AppLayout({ chatView, outputPanel, onBrandingClick }: AppLayoutProps) {
  const { activeOutput, briefGenerated, slidesGenerated, setActiveOutput, mobileTab, setMobileTab } = useChat()
  const isMobile = useIsMobile()
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1024px)')
  const showOutput = !isMobile && activeOutput !== null
  const outputRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (showOutput && outputRef.current) {
      const focusable = outputRef.current.querySelector<HTMLElement>(
        'button, [tabindex]:not([tabindex="-1"])'
      )
      focusable?.focus()
    }
  }, [showOutput])

  const handleMobileTabChange = (tab: 'chat' | 'brief' | 'slides' | 'data') => {
    setMobileTab(tab)
    if (tab !== 'chat') {
      setActiveOutput(tab as 'brief' | 'slides' | 'data')
    }
  }

  return (
    <div className="h-screen flex flex-col">
      <TopBar onBrandingClick={onBrandingClick} />

      <div className="flex-1 overflow-hidden">
        {isMobile ? (
          <div className="h-full pb-14">
            <div
              id={`tabpanel-${mobileTab}`}
              role="tabpanel"
              aria-labelledby={`tab-${mobileTab}`}
            >
              {mobileTab === 'chat' ? chatView : outputPanel}
            </div>
          </div>
        ) : (
          <div className="flex h-full">
            <div
              className="border-r border-border overflow-hidden"
              style={{
                width: showOutput ? (isTablet ? '50%' : '60%') : '100%',
                transition: 'width 200ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              {chatView}
            </div>
            <div
              ref={outputRef}
              className="overflow-hidden flex flex-col"
              style={{
                width: showOutput ? (isTablet ? '50%' : '40%') : '0%',
                opacity: showOutput ? 1 : 0,
                transition: 'width 200ms cubic-bezier(0.4, 0, 0.2, 1), opacity 150ms ease',
              }}
            >
              {outputPanel}
            </div>
          </div>
        )}
      </div>

      {isMobile && (
        <MobileTabBar
          activeTab={mobileTab}
          onTabChange={handleMobileTabChange}
          briefAvailable={briefGenerated}
          slidesAvailable={slidesGenerated}
        />
      )}
    </div>
  )
}
