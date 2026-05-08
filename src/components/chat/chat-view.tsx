'use client'

import { useRef, useState, useCallback, type KeyboardEvent, type ChangeEvent } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { AttachmentIcon, Cancel01Icon, ArrowUp01Icon } from '@hugeicons/core-free-icons'
import { CheckIcon, CopyIcon, FileIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from '@/components/ui/input-group'
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from '@/components/ai-elements/conversation'
import {
  Message,
  MessageContent,
  MessageResponse,
} from '@/components/ai-elements/message'
import { Suggestions, Suggestion } from '@/components/ai-elements/suggestion'
import { toast } from 'sonner'
import { ACCEPTED_EXTENSIONS_STRING, filterValidFiles } from '@/lib/file-constants'
import { useChat } from '@/contexts/chat-context'
import { useDocuments } from '@/contexts/documents-context'
import { ProcessingStepper } from './processing-stepper'
import { ChatDropzone } from './chat-dropzone'

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const Icon = copied ? CheckIcon : CopyIcon

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [text])

  return (
    <button
      onClick={handleCopy}
      className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-foreground p-1 rounded-md"
      aria-label="Copy message"
    >
      <Icon size={14} />
    </button>
  )
}

const PROMPT_SUGGESTIONS = [
  'Summarise my uploaded documents',
  'Generate a strategy brief',
  'Create presentation slides',
  'Identify key risks',
]

export function ChatView() {
  const { messages, isProcessing, sendMessage, setActiveOutput } = useChat()
  const { files, addFiles, removeFile, clearFiles } = useDocuments()

  const [input, setInput] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSend = useCallback((text?: string) => {
    const trimmed = (text ?? input).trim()
    if (!trimmed || isProcessing) return
    const hasFiles = files.length > 0
    const fileRefs = hasFiles ? files.map(f => f.id) : undefined
    const fileAttachments = hasFiles ? files.map(f => ({ id: f.id, name: f.name })) : undefined
    sendMessage(trimmed, fileRefs, fileAttachments)
    setInput('')
    if (hasFiles) clearFiles()
  }, [input, isProcessing, sendMessage, files, clearFiles])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        handleSend()
      }
    },
    [handleSend]
  )

  const handleFileChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const fileList = e.target.files
      if (!fileList?.length) return
      const { valid, rejected } = filterValidFiles(Array.from(fileList))
      if (rejected.length > 0) {
        toast.error(`Unsupported file${rejected.length > 1 ? 's' : ''}: ${rejected.map(f => f.name).join(', ')}`, {
          description: 'Accepted formats: DOCX, XLSX, XLS, CSV, TXT, PDF, PPTX',
        })
      }
      if (valid.length > 0) {
        addFiles(valid)
      }
      e.target.value = ''
    },
    [addFiles]
  )

  const handleSuggestionClick = useCallback(
    (suggestion: string) => {
      if (files.length === 0) {
        toast.info('Upload documents first for better results', {
          description: 'You can still proceed without files.',
          action: { label: 'Send anyway', onClick: () => handleSend(suggestion) },
        })
        return
      }
      handleSend(suggestion)
    },
    [handleSend, files.length]
  )

  const isEmpty = messages.length === 0

  return (
    <ChatDropzone>
      {/* Message list */}
      <Conversation className="flex-1">
        <ConversationContent className="mx-auto w-full max-w-7xl">
          {isEmpty ? (
            <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
              <div className="space-y-2">
                <h2 className="text-xl font-semibold">What can I help with?</h2>
                <p className="text-sm text-muted-foreground">
                  Upload documents or ask a question to get started.
                </p>
              </div>
              <Suggestions className="mx-auto">
                {PROMPT_SUGGESTIONS.map(s => (
                  <Suggestion
                    key={s}
                    suggestion={s}
                    onClick={handleSuggestionClick}
                  />
                ))}
              </Suggestions>
            </div>
          ) : (
            messages.map(msg => {
              if (msg.role === 'user') {
                return (
                  <Message key={msg.id} from="user">
                    {msg.fileAttachments && msg.fileAttachments.length > 0 && (
                      <div className="ml-auto flex flex-wrap justify-end gap-1.5">
                        {msg.fileAttachments.map(f => (
                          <span
                            key={f.id}
                            className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-2 py-1 text-xs text-muted-foreground"
                          >
                            <FileIcon size={12} />
                            {f.name}
                          </span>
                        ))}
                      </div>
                    )}
                    <MessageContent>
                      <MessageResponse>{msg.content}</MessageResponse>
                    </MessageContent>
                    <div className="ml-auto"><CopyButton text={msg.content} /></div>
                  </Message>
                )
              }

              if (msg.type === 'processing') {
                return (
                  <Message key={msg.id} from="assistant">
                    <MessageContent>
                      <ProcessingStepper
                        steps={msg.streamedSteps ?? []}
                        isComplete={msg.streamComplete ?? false}
                        summaryText={msg.summaryText ?? 'Done'}
                      />
                      {msg.streamComplete && msg.actionType && (
                        <Button
                          size="sm"
                          className="mt-3 gap-2"
                          onClick={() => setActiveOutput(msg.actionType!)}
                        >
                          View {msg.actionType === 'brief' ? 'Strategy Brief' : 'Slide Deck'}
                        </Button>
                      )}
                    </MessageContent>
                  </Message>
                )
              }

              return (
                <Message key={msg.id} from="assistant">
                  <MessageContent>
                    <MessageResponse>{msg.content}</MessageResponse>
                  </MessageContent>
                  <CopyButton text={msg.content} />
                </Message>
              )
            })
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      {/* Input area */}
      <div className="border-t bg-background px-4 pb-4 pt-3">
        <div className="mx-auto w-full max-w-7xl space-y-2">
          {/* File chips with remove buttons */}
          {files.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {files.map(f => (
                <Badge
                  key={f.id}
                  variant="secondary"
                  className={`gap-1.5 pl-2 pr-1 text-xs ${f.status === 'error' ? 'border border-destructive text-destructive' : ''}`}
                  title={f.status === 'error' ? `Failed to parse ${f.name}` : f.name}
                >
                  {f.name}
                  <button
                    onClick={() => removeFile(f.id)}
                    className="ml-0.5 rounded-sm p-0.5 hover:bg-muted-foreground/20 transition-colors"
                    aria-label={`Remove ${f.name}`}
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={12} />
                  </button>
                </Badge>
              ))}
            </div>
          )}

          {/* Input group */}
          <div className="relative">
            <InputGroup>
              <InputGroupAddon align="inline-start">
                <InputGroupButton
                  size="icon-sm"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Attach files"
                >
                  <HugeiconsIcon icon={AttachmentIcon} size={16} />
                </InputGroupButton>
              </InputGroupAddon>

              <InputGroupTextarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={isProcessing ? 'Processing…' : 'Message ChangeTools…'}
                rows={1}
                className="min-h-9 max-h-40 overflow-y-auto py-2"
                disabled={isProcessing}
              />

              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  size="icon-sm"
                  variant={input.trim() ? 'default' : 'ghost'}
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isProcessing}
                  aria-label="Send message"
                >
                  <HugeiconsIcon icon={ArrowUp01Icon} size={16} />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>

            {isProcessing && (
              <div className="absolute inset-0 flex items-center justify-center rounded-md bg-background/60 backdrop-blur-[1px]">
                <span className="text-xs text-muted-foreground">Processing your request…</span>
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            accept={ACCEPTED_EXTENSIONS_STRING}
            onChange={handleFileChange}
          />
        </div>
      </div>
    </ChatDropzone>
  )
}
