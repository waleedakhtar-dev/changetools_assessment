'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Button } from '@/components/ui/button'
import { ProcessingStepper } from './processing-stepper'
import { useChat } from '@/contexts/chat-context'
import { cn } from '@/lib/utils'
import type { Message } from '@/types'
import { HugeiconsIcon } from '@hugeicons/react'
import { UserIcon, AiChat02Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'

interface ChatMessageProps {
  message: Message
}

export function ChatMessage({ message }: ChatMessageProps) {
  const { setActiveOutput } = useChat()
  const isUser = message.role === 'user'

  return (
    <div className={cn('flex gap-3 py-3', isUser ? 'flex-row-reverse' : '')}>
      <div className={cn(
        'size-7 rounded-full flex items-center justify-center shrink-0 mt-0.5',
        isUser ? 'bg-primary' : 'bg-muted'
      )}>
        <HugeiconsIcon
          icon={isUser ? UserIcon : AiChat02Icon}
          size={14}
          className={isUser ? 'text-primary-foreground' : 'text-muted-foreground'}
        />
      </div>

      <div className={cn('flex-1 min-w-0', isUser ? 'text-right' : '')}>
        {message.type === 'processing' && (
          <ProcessingStepper
            steps={message.streamedSteps || []}
            isComplete={message.streamComplete || false}
            summaryText={message.summaryText || 'Processing complete'}
          />
        )}

        {message.type === 'text' && (
          <div className={cn(
            'prose prose-sm max-w-none',
            isUser && 'inline-block text-left bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-2 [&_*]:text-primary-foreground'
          )}>
            {isUser ? (
              <p className="m-0">{message.content}</p>
            ) : (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            )}
          </div>
        )}

        {message.type === 'action' && message.actionType && (
          <div className="flex items-center gap-2 mt-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setActiveOutput(message.actionType!)}
            >
              View {message.actionType === 'brief' ? 'Strategy Brief' : 'Slide Deck'}
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} className="ml-1" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
