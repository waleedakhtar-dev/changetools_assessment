'use client'

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import type { FileAttachment, Message, ProcessingStep } from '@/types'

interface ChatContextValue {
  messages: Message[]
  isProcessing: boolean
  activeOutput: 'brief' | 'slides' | 'data' | null
  lastActiveTab: 'brief' | 'slides' | 'data'
  briefGenerated: boolean
  slidesGenerated: boolean
  mobileTab: 'chat' | 'brief' | 'slides' | 'data'
  setMobileTab: (tab: 'chat' | 'brief' | 'slides' | 'data') => void
  sendMessage: (content: string, fileRefs?: string[], fileAttachments?: FileAttachment[]) => void
  setActiveOutput: (tab: 'brief' | 'slides' | 'data' | null) => void
  resetChat: () => void
}

const ChatContext = createContext<ChatContextValue | null>(null)

interface SSEEvent {
  type: 'step' | 'summary' | 'result' | 'done' | 'text-delta'
  step?: ProcessingStep
  index?: number
  text?: string
  content?: string
  delta?: string
  actionType?: 'brief' | 'slides'
}

function parseSSELines(chunk: string): SSEEvent[] {
  return chunk
    .split('\n')
    .filter(line => line.startsWith('data: '))
    .map(line => {
      try {
        return JSON.parse(line.slice(6)) as SSEEvent
      } catch {
        return null
      }
    })
    .filter((e): e is SSEEvent => e !== null)
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [activeOutput, setActiveOutput] = useState<'brief' | 'slides' | 'data' | null>(null)
  const [lastActiveTab, setLastActiveTab] = useState<'brief' | 'slides' | 'data'>('brief')
  const [briefGenerated, setBriefGenerated] = useState(false)
  const [slidesGenerated, setSlidesGenerated] = useState(false)
  const [mobileTab, setMobileTab] = useState<'chat' | 'brief' | 'slides' | 'data'>('chat')
  const processingMsgIdRef = useRef<string | null>(null)
  const streamingTextMsgIdRef = useRef<string | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  const handleSetActiveOutput = useCallback((tab: 'brief' | 'slides' | 'data' | null) => {
    setActiveOutput(tab)
    if (tab) {
      setLastActiveTab(tab)
      setMobileTab(tab)
    } else {
      setMobileTab('chat')
    }
  }, [])

  const resetChat = useCallback(() => {
    abortControllerRef.current?.abort()
    abortControllerRef.current = null
    setMessages([])
    setIsProcessing(false)
    setActiveOutput(null)
    setBriefGenerated(false)
    setSlidesGenerated(false)
    setMobileTab('chat')
    processingMsgIdRef.current = null
    streamingTextMsgIdRef.current = null
  }, [])

  const sendMessage = useCallback(async (content: string, fileRefs?: string[], fileAttachments?: FileAttachment[]) => {
    if (isProcessing) return

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      type: 'text',
      content,
      timestamp: Date.now(),
      fileRefs,
      fileAttachments,
    }

    const processingMsgId = crypto.randomUUID()
    processingMsgIdRef.current = processingMsgId

    const processingMsg: Message = {
      id: processingMsgId,
      role: 'assistant',
      type: 'processing',
      content: '',
      timestamp: Date.now(),
      streamedSteps: [],
      streamComplete: false,
    }

    setMessages(prev => [...prev, userMsg, processingMsg])
    setIsProcessing(true)

    try {
      const abortController = new AbortController()
      abortControllerRef.current = abortController
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content, fileRefs }),
        signal: abortController.signal,
      })

      if (!res.body) throw new Error('No response body')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''
        const events = parseSSELines(lines.join('\n'))

        for (const event of events) {
          switch (event.type) {
            case 'step':
              if (event.step) {
                setMessages(prev => prev.map(m => {
                  if (m.id !== processingMsgId) return m
                  return {
                    ...m,
                    streamedSteps: [...(m.streamedSteps || []), event.step!],
                  }
                }))
              }
              break

            case 'summary':
              setMessages(prev => prev.map(m => {
                if (m.id !== processingMsgId) return m
                return {
                  ...m,
                  summaryText: event.text,
                  streamComplete: true,
                  actionType: event.actionType ?? m.actionType,
                }
              }))
              if (event.actionType === 'brief') {
                setBriefGenerated(true)
                handleSetActiveOutput('brief')
              } else if (event.actionType === 'slides') {
                setSlidesGenerated(true)
                handleSetActiveOutput('slides')
              }
              break

            case 'text-delta':
              if (event.delta) {
                if (!streamingTextMsgIdRef.current) {
                  const newId = crypto.randomUUID()
                  streamingTextMsgIdRef.current = newId
                  const textMsg: Message = {
                    id: newId,
                    role: 'assistant',
                    type: 'text',
                    content: event.delta,
                    timestamp: Date.now(),
                  }
                  setMessages(prev => [...prev, textMsg])
                } else {
                  const msgId = streamingTextMsgIdRef.current
                  setMessages(prev => prev.map(m =>
                    m.id === msgId ? { ...m, content: m.content + event.delta } : m
                  ))
                }
              }
              break

            case 'result':
              if (event.actionType) {
                setMessages(prev => prev.map(m => {
                  if (m.id !== processingMsgId) return m
                  return { ...m, actionType: event.actionType }
                }))
              }
              if (event.content) {
                const textMsg: Message = {
                  id: crypto.randomUUID(),
                  role: 'assistant',
                  type: 'text',
                  content: event.content,
                  timestamp: Date.now(),
                }
                setMessages(prev => [...prev, textMsg])
              }
              break

            case 'done':
              setMessages(prev => prev.map(m => {
                if (m.id !== processingMsgId) return m
                if (m.streamComplete) return m
                return { ...m, streamComplete: true, summaryText: m.summaryText ?? 'Done' }
              }))
              setIsProcessing(false)
              processingMsgIdRef.current = null
              streamingTextMsgIdRef.current = null
              abortControllerRef.current = null
              break
          }
        }
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      abortControllerRef.current = null
      console.error('Stream error:', error)
      setIsProcessing(false)
      const failedId = processingMsgIdRef.current
      processingMsgIdRef.current = null
      streamingTextMsgIdRef.current = null
      setMessages(prev => prev.map(m => {
        if (m.id === failedId && m.type === 'processing') {
          return { ...m, type: 'text' as const, content: 'Something went wrong. Please try again.', streamComplete: true }
        }
        return m
      }))
    }
  }, [isProcessing, handleSetActiveOutput])

  return (
    <ChatContext.Provider
      value={{
        messages,
        isProcessing,
        activeOutput,
        lastActiveTab,
        briefGenerated,
        slidesGenerated,
        mobileTab,
        setMobileTab,
        sendMessage,
        setActiveOutput: handleSetActiveOutput,
        resetChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export function useChat(): ChatContextValue {
  const ctx = useContext(ChatContext)
  if (!ctx) throw new Error('useChat must be used within a ChatProvider')
  return ctx
}
