import type { ProcessingStep } from '@/types'

export const analysisSteps: ProcessingStep[] = [
  { label: 'Reading documents', description: 'Parsing uploaded files...' },
  { label: 'Extracting insights', description: 'Identifying key themes and data points...' },
  { label: 'Identifying risks', description: 'Analyzing change risks and dependencies...' },
  { label: 'Validating outputs', description: 'Cross-referencing findings with source data...' },
  { label: 'Generating results', description: 'Composing strategy brief...' }
]

export const slideGenerationSteps: ProcessingStep[] = [
  { label: 'Preparing content', description: 'Selecting key findings for slides...' },
  { label: 'Applying branding', description: 'Using your brand colors and logo...' },
  { label: 'Laying out slides', description: 'Composing 8-slide deck...' },
  { label: 'Rendering preview', description: 'Generating visual preview...' }
]

interface MockResponse {
  match: (msg: string) => boolean
  type: 'text' | 'processing' | 'action'
  content: string
  actionType?: 'brief' | 'slides'
  processingSteps?: ProcessingStep[]
  summaryText?: string
  delay: number
}

export const mockResponses: MockResponse[] = [
  {
    match: (msg) => /analyz|analyse|review|look at|check these/i.test(msg),
    type: 'processing',
    content: '',
    actionType: 'brief',
    processingSteps: analysisSteps,
    summaryText: 'Analysis complete - 12 insights, 5 risks, 8 KPIs identified',
    delay: 500
  },
  {
    match: (msg) => /generate.*brief|strategy brief|create.*brief/i.test(msg),
    type: 'processing',
    content: '',
    actionType: 'brief',
    processingSteps: analysisSteps,
    summaryText: 'Strategy brief generated - 5 risks, 6 stakeholder groups, 8 KPIs, 7 actions',
    delay: 500
  },
  {
    match: (msg) => /slide|deck|presentation|pptx/i.test(msg),
    type: 'processing',
    content: '',
    actionType: 'slides',
    processingSteps: slideGenerationSteps,
    summaryText: 'Slide deck generated - 8 slides ready for preview and download',
    delay: 500
  },
  {
    match: (msg) => /risk/i.test(msg),
    type: 'text',
    content: `### Risk Analysis Deep Dive\n\nThe analysis identified **5 key risks** across the transformation initiative:\n\n**Critical Risks:**\n1. **Middle management resistance** (78% likelihood) - This is the highest-priority risk. Three of five department heads have explicitly voiced concerns about AI replacing their teams. Without intervention, this resistance could cascade to front-line employees.\n\n2. **Employee engagement decline** (65% likelihood) - Engagement scores dropped from 72% to 60% in Q1 alone. This trajectory suggests potential retention issues if not addressed within 30 days.\n\n**Moderate Risks:**\n3. **Skills gap** (82% likelihood) - While highly likely, impact is manageable with structured training. Only 23% of staff currently feel confident with AI tools.\n\n4. **Timeline slippage** (55% likelihood) - The 2024 transformation ran 3 months late. Building in buffer and using 30-day sprints mitigates this.\n\n**Lower Priority:**\n5. **Data privacy** (40% likelihood) - Legal has flagged 4 GDPR gaps but the IT team is confident these are addressable within the governance policy timeline.\n\nWould you like me to generate a slide deck with these findings, or explore any specific risk in more detail?`,
    delay: 2000
  },
  {
    match: (msg) => /stakeholder|who|team|people|resistance/i.test(msg),
    type: 'text',
    content: `### Stakeholder Landscape\n\nThe analysis maps **6 stakeholder groups** across influence and sentiment:\n\n| Group | Influence | Sentiment |\n|---|---|---|\n| Executive Leadership | High | Positive |\n| Middle Management | High | **Resistant** |\n| IT Department | Medium | Positive |\n| Front-line Employees | Medium | Neutral |\n| HR Department | Medium | Positive |\n| External Clients | Low | Neutral |\n\n**Key insight:** The most critical gap is with **Middle Management** - they have high influence but resistant sentiment. The AI Champions programme directly targets this group by giving them ownership and visibility in the transformation.\n\n**Front-line employees** are neutral but trending negative. The weekly town halls and anonymous feedback channel are designed to address this before sentiment shifts to resistant.\n\nWould you like me to focus on a specific stakeholder group or generate recommended engagement strategies?`,
    delay: 2200
  },
  {
    match: (msg) => /kpi|metric|target|adjust|performance/i.test(msg),
    type: 'text',
    content: `### KPI Analysis\n\nCurrently tracking **8 KPIs** - 2 are off-track, 6 are at-risk. None are fully on-track yet, which is expected at this stage of transformation.\n\n**Most concerning:**\n- **Employee Engagement**: 60% vs 75% target - declining trend over 6 months\n- **AI Tool Adoption**: 23% vs 60% target - growing but slowly\n\n**Showing progress:**\n- **Training Completion**: 45% vs 80% target - steady upward trend\n- **Process Efficiency**: +12% vs +25% target - pilot results promising\n\nThe KPI targets in the analysis are based on industry benchmarks for similar transformations. They're intentionally ambitious - achieving 80% of targets within the first 90 days would be considered a strong outcome.\n\nIf you'd like, I can adjust the target thresholds or focus on specific metrics for the slide deck.`,
    delay: 1800
  }
]

export const fallbackResponse: Omit<MockResponse, 'match'> = {
  type: 'text',
  content: `I've reviewed the analysis findings. Based on the documents provided, the change initiative is tracking with moderate risk levels.\n\nKey areas to monitor:\n- **Engagement scores** continue to trend downward - the communications strategy is critical\n- **Training programme** shows the most promising trajectory\n- **Quick wins** in the pilot department demonstrate 12% efficiency gains\n\nWould you like me to:\n- Deep dive into any specific area (risks, stakeholders, KPIs)?\n- Generate a slide deck for client presentation?\n- Explore alternative mitigation strategies?`,
  delay: 1500
}
