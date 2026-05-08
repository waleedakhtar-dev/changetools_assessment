export interface UploadedFile {
  id: string
  file: File
  name: string
  size: number
  type: string
  status: 'parsing' | 'ready' | 'error'
}

export interface SheetData {
  name: string
  headers: string[]
  rows: (string | number)[][]
}

export interface ExtractedContent {
  fileId: string
  type: 'text' | 'table'
  content: string | SheetData[]
}

export interface FileAttachment {
  id: string
  name: string
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  type: 'text' | 'processing' | 'action'
  content: string
  timestamp: number
  fileRefs?: string[]
  fileAttachments?: FileAttachment[]
  actionType?: 'brief' | 'slides'
  processingSteps?: ProcessingStep[]
  summaryText?: string
  streamedSteps?: ProcessingStep[]
  streamComplete?: boolean
}

export interface ProcessingStep {
  label: string
  description: string
}

export interface BrandingState {
  logo: File | null
  logoUrl: string | null
  primaryColor: string
  secondaryColor: string
}

export interface Risk {
  id: number
  risk: string
  severity: 'High' | 'Medium' | 'Low'
  likelihood: number
  impact: 'High' | 'Medium' | 'Low'
  mitigation: string
  evidence: string
  source: string
}

export interface Stakeholder {
  id: number
  group: string
  influence: 'High' | 'Medium' | 'Low'
  sentiment: 'Positive' | 'Neutral' | 'Resistant'
  concerns: string
  approach: string
}

export interface KPI {
  id: number
  name: string
  current: number
  target: number
  unit: string
  status: 'on-track' | 'at-risk' | 'off-track'
  trend: number[]
}

export interface Action {
  id: number
  title: string
  priority: 'Critical' | 'High' | 'Medium'
  owner: string
  timeline: string
  detail: string
  linkedRisks: number[]
  linkedKPIs: string[]
}

export interface Evidence {
  id: number
  quote: string
  source: string
  supports: string
}

export interface StrategyBrief {
  executiveSummary: string
  confidence: number
  risks: Risk[]
  stakeholders: Stakeholder[]
  kpis: KPI[]
  actions: Action[]
  evidence: Evidence[]
}

export interface SlideContent {
  id: number
  title: string
  type: 'title' | 'summary' | 'risks' | 'stakeholders' | 'kpis' | 'actions' | 'evidence' | 'next-steps'
  content: string
  bullets?: string[]
  data?: Record<string, unknown>
}
