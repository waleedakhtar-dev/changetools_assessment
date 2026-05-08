'use client'

import { cn } from '@/lib/utils'
import { HugeiconsIcon } from '@hugeicons/react'
import { Message01Icon, File01Icon, PresentationBarChart01Icon, Database01Icon } from '@hugeicons/core-free-icons'

type Tab = 'chat' | 'brief' | 'slides' | 'data'

interface MobileTabBarProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
  briefAvailable: boolean
  slidesAvailable: boolean
}

const tabs: { id: Tab; label: string; icon: typeof Message01Icon }[] = [
  { id: 'chat', label: 'Chat', icon: Message01Icon },
  { id: 'brief', label: 'Strategy', icon: File01Icon },
  { id: 'slides', label: 'Slides', icon: PresentationBarChart01Icon },
  { id: 'data', label: 'Data', icon: Database01Icon },
]

export function MobileTabBar({ activeTab, onTabChange, briefAvailable, slidesAvailable }: MobileTabBarProps) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-14 border-t border-border bg-background flex items-center z-50" role="tablist">
      {tabs.map(tab => {
        const disabled = (tab.id === 'brief' && !briefAvailable) || (tab.id === 'slides' && !slidesAvailable)
        return (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`tabpanel-${tab.id}`}
            disabled={disabled}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              'flex-1 flex flex-col items-center justify-center gap-0.5 text-xs transition-colors',
              activeTab === tab.id ? 'text-primary' : 'text-muted-foreground',
              disabled && 'opacity-40 cursor-not-allowed'
            )}
          >
            <HugeiconsIcon icon={tab.icon} size={20} />
            <span>{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
