interface ProcessingStep {
  label: string
  description: string
}

interface ServerResponse {
  match: (msg: string) => boolean
  hasProcessing: boolean
  steps?: ProcessingStep[]
  summaryText?: string
  content: string
  actionType?: 'brief' | 'slides'
  baseDelay: number
  stepDelay: number
}

const analysisSteps: ProcessingStep[] = [
  { label: 'Reading documents', description: 'Parsing uploaded files...' },
  { label: 'Extracting insights', description: 'Identifying key themes and data points...' },
  { label: 'Identifying risks', description: 'Analyzing change risks and dependencies...' },
  { label: 'Validating outputs', description: 'Cross-referencing findings with source data...' },
  { label: 'Generating results', description: 'Composing strategy brief...' },
]

const slideSteps: ProcessingStep[] = [
  { label: 'Preparing content', description: 'Selecting key findings for slides...' },
  { label: 'Applying branding', description: 'Using your brand colors and logo...' },
  { label: 'Laying out slides', description: 'Composing 8-slide deck...' },
  { label: 'Rendering preview', description: 'Generating visual preview...' },
]

const responses: ServerResponse[] = [
  {
    match: (msg) => /analyz|analyse|summari[sz]e|review|look at|check these/i.test(msg),
    hasProcessing: true,
    steps: analysisSteps,
    summaryText: 'Analysis complete - 12 insights, 5 risks, 8 KPIs identified',
    content: '',
    actionType: 'brief',
    baseDelay: 300,
    stepDelay: 1800,
  },
  {
    match: (msg) => /generate.*brief|strategy brief|create.*brief/i.test(msg),
    hasProcessing: true,
    steps: analysisSteps,
    summaryText: 'Strategy brief generated - 5 risks, 6 stakeholder groups, 8 KPIs, 7 actions',
    content: '',
    actionType: 'brief',
    baseDelay: 300,
    stepDelay: 1800,
  },
  {
    match: (msg) => /slide|deck|presentation|pptx/i.test(msg),
    hasProcessing: true,
    steps: slideSteps,
    summaryText: 'Slide deck generated - 8 slides ready for preview and download',
    content: '',
    actionType: 'slides',
    baseDelay: 300,
    stepDelay: 1800,
  },
  {
    match: (msg) => /risk/i.test(msg),
    hasProcessing: false,
    content: `### Risk Analysis Deep Dive

The analysis identified **5 key risks** across the transformation initiative:

**Critical Risks:**
1. **Middle management resistance** (78% likelihood) - This is the highest-priority risk. Three of five department heads have explicitly voiced concerns about AI replacing their teams. Without intervention, this resistance could cascade to front-line employees.

2. **Employee engagement decline** (65% likelihood) - Engagement scores dropped from 72% to 60% in Q1 alone. This trajectory suggests potential retention issues if not addressed within 30 days.

**Moderate Risks:**
3. **Skills gap** (82% likelihood) - While highly likely, impact is manageable with structured training. Only 23% of staff currently feel confident with AI tools.

4. **Timeline slippage** (55% likelihood) - The 2024 transformation ran 3 months late. Building in buffer and using 30-day sprints mitigates this.

**Lower Priority:**
5. **Data privacy** (40% likelihood) - Legal has flagged 4 GDPR gaps but the IT team is confident these are addressable within the governance policy timeline.

Would you like me to generate a slide deck with these findings, or explore any specific risk in more detail?`,
    baseDelay: 1500,
    stepDelay: 0,
  },
  {
    match: (msg) => /stakeholder|who|team|people|resistance/i.test(msg),
    hasProcessing: false,
    content: `### Stakeholder Landscape

The analysis maps **6 stakeholder groups** across influence and sentiment:

| Group | Influence | Sentiment |
|---|---|---|
| Executive Leadership | High | Positive |
| Middle Management | High | **Resistant** |
| IT Department | Medium | Positive |
| Front-line Employees | Medium | Neutral |
| HR Department | Medium | Positive |
| External Clients | Low | Neutral |

**Key insight:** The most critical gap is with **Middle Management** - they have high influence but resistant sentiment. The AI Champions programme directly targets this group by giving them ownership and visibility in the transformation.

**Front-line employees** are neutral but trending negative. The weekly town halls and anonymous feedback channel are designed to address this before sentiment shifts to resistant.

Would you like me to focus on a specific stakeholder group or generate recommended engagement strategies?`,
    baseDelay: 1800,
    stepDelay: 0,
  },
  {
    match: (msg) => /kpi|metric|target|adjust|performance/i.test(msg),
    hasProcessing: false,
    content: `### KPI Analysis

Currently tracking **8 KPIs** - 2 are off-track, 6 are at-risk. None are fully on-track yet, which is expected at this stage of transformation.

**Most concerning:**
- **Employee Engagement**: 60% vs 75% target - declining trend over 6 months
- **AI Tool Adoption**: 23% vs 60% target - growing but slowly

**Showing progress:**
- **Training Completion**: 45% vs 80% target - steady upward trend
- **Process Efficiency**: +12% vs +25% target - pilot results promising

The KPI targets in the analysis are based on industry benchmarks for similar transformations. They're intentionally ambitious - achieving 80% of targets within the first 90 days would be considered a strong outcome.

If you'd like, I can adjust the target thresholds or focus on specific metrics for the slide deck.`,
    baseDelay: 1500,
    stepDelay: 0,
  },
]

const fallback: Omit<ServerResponse, 'match'> = {
  hasProcessing: false,
  content: `I've reviewed the analysis findings. Based on the documents provided, the change initiative is tracking with moderate risk levels.

Key areas to monitor:
- **Engagement scores** continue to trend downward - the communications strategy is critical
- **Training programme** shows the most promising trajectory
- **Quick wins** in the pilot department demonstrate 12% efficiency gains

Would you like me to:
- Deep dive into any specific area (risks, stakeholders, KPIs)?
- Generate a slide deck for client presentation?
- Explore alternative mitigation strategies?`,
  baseDelay: 1200,
  stepDelay: 0,
}

export function matchResponse(message: string): Omit<ServerResponse, 'match'> {
  const matched = responses.find(r => r.match(message))
  if (matched) {
    const { match: _m, ...rest } = matched
    return rest
  }
  return fallback
}
