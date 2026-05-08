'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { HugeiconsIcon } from '@hugeicons/react'
import { PaintBrush01Icon, PencilEdit02Icon } from '@hugeicons/core-free-icons'
import { useChat } from '@/contexts/chat-context'
import { useDocuments } from '@/contexts/documents-context'

interface TopBarProps {
  onBrandingClick: () => void
}

export function TopBar({ onBrandingClick }: TopBarProps) {
  const { resetChat, messages } = useChat()
  const { clearFiles } = useDocuments()

  return (
    <header className="h-14 border-b border-border flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <Image
            src="/logo.png"
            alt="Obsidian Group"
            width={32}
            height={32}
            className="size-8 object-contain"
            priority
          />
          <span className="font-semibold text-lg tracking-tight">ChangeTools</span>
        </Link>
        {messages.length > 0 && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => {
              if (window.confirm('Start a new conversation? Current chat and files will be cleared.')) {
                resetChat()
                clearFiles()
              }
            }}
            aria-label="New chat"
            className="ml-1"
          >
            <HugeiconsIcon icon={PencilEdit02Icon} size={16} />
          </Button>
        )}
      </div>
      <Button variant="outline" size="sm" onClick={onBrandingClick}>
        <HugeiconsIcon icon={PaintBrush01Icon} size={16} />
        <span className="hidden sm:inline ml-2">Branding</span>
      </Button>
    </header>
  )
}
