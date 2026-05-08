import type { StrategyBrief } from '@/types'

export const mockStrategyBrief: StrategyBrief = {
  executiveSummary: `## Change Strategy Overview

Obsidian Group is undergoing a significant organisational transformation driven by the integration of AI-powered systems into its core operations. Based on analysis of internal call notes, KPI data, and operational metrics, this change initiative carries a **high probability of success** with proper stakeholder alignment and phased execution.

Key findings indicate strong executive sponsorship but moderate resistance at the middle-management level, primarily driven by concerns about role displacement and skills gaps. The data reveals that employee engagement scores have declined 12% over the past quarter, suggesting urgency in communication strategy.

The recommended approach prioritises transparent communication, targeted upskilling programmes, and measurable quick wins within the first 90 days to build momentum and trust across all stakeholder groups.`,

  confidence: 87,

  risks: [
    { id: 1, risk: 'Middle management resistance to AI integration', severity: 'High', likelihood: 78, impact: 'High', mitigation: 'Establish AI Champions programme with middle managers as leads. Provide hands-on training and clear role evolution pathways.', evidence: 'Call notes indicate 3 of 5 department heads expressed concerns about team displacement.', source: 'Obsidian_Group_AI_Call_Notes.docx' },
    { id: 2, risk: 'Employee engagement decline during transition', severity: 'High', likelihood: 65, impact: 'High', mitigation: 'Launch weekly town halls and anonymous feedback channels. Celebrate early wins publicly.', evidence: 'Employee engagement KPI dropped from 72% to 60% in Q1 2026.', source: 'KPI_Metrics.xlsx' },
    { id: 3, risk: 'Skills gap in AI tool adoption', severity: 'Medium', likelihood: 82, impact: 'Medium', mitigation: 'Partner with training provider for 6-week AI literacy programme. Create internal knowledge base.', evidence: 'Only 23% of staff report confidence with current AI tools.', source: 'Obsidian_Group_AI_Call_Notes.docx' },
    { id: 4, risk: 'Timeline slippage due to change fatigue', severity: 'Medium', likelihood: 55, impact: 'Medium', mitigation: 'Break implementation into 30-day sprints with clear deliverables. Allow buffer between phases.', evidence: 'Previous transformation in 2024 ran 3 months over schedule.', source: 'Obsidian_Group_AI_Call_Notes.docx' },
    { id: 5, risk: 'Data privacy concerns with AI systems', severity: 'Low', likelihood: 40, impact: 'High', mitigation: 'Publish AI data governance policy. Conduct privacy impact assessment before rollout.', evidence: 'Legal team flagged GDPR compliance requirements for AI processing.', source: 'Obsidian_Group_AI_Call_Notes.docx' }
  ],

  stakeholders: [
    { id: 1, group: 'Executive Leadership', influence: 'High', sentiment: 'Positive', concerns: 'ROI timeline and competitive advantage', approach: 'Monthly progress dashboards with financial impact metrics' },
    { id: 2, group: 'Middle Management', influence: 'High', sentiment: 'Resistant', concerns: 'Role displacement, team restructuring, loss of authority', approach: 'AI Champions programme, direct involvement in implementation decisions' },
    { id: 3, group: 'IT Department', influence: 'Medium', sentiment: 'Positive', concerns: 'Infrastructure readiness, integration complexity', approach: 'Technical roadmap co-creation, dedicated integration support' },
    { id: 4, group: 'Front-line Employees', influence: 'Medium', sentiment: 'Neutral', concerns: 'Job security, learning curve, daily workflow disruption', approach: 'Hands-on training, gradual rollout, peer support networks' },
    { id: 5, group: 'HR Department', influence: 'Medium', sentiment: 'Positive', concerns: 'Upskilling logistics, retention during transition', approach: 'Co-design training programme, retention incentive framework' },
    { id: 6, group: 'External Clients', influence: 'Low', sentiment: 'Neutral', concerns: 'Service continuity, data handling transparency', approach: 'Proactive client communication, service guarantee during transition' }
  ],

  kpis: [
    { id: 1, name: 'Employee Engagement Score', current: 60, target: 75, unit: '%', status: 'off-track', trend: [72, 70, 68, 65, 62, 60] },
    { id: 2, name: 'AI Tool Adoption Rate', current: 23, target: 60, unit: '%', status: 'off-track', trend: [5, 8, 12, 15, 19, 23] },
    { id: 3, name: 'Training Completion Rate', current: 45, target: 80, unit: '%', status: 'at-risk', trend: [10, 20, 28, 35, 40, 45] },
    { id: 4, name: 'Process Efficiency Gain', current: 12, target: 25, unit: '%', status: 'at-risk', trend: [0, 2, 5, 7, 10, 12] },
    { id: 5, name: 'Stakeholder Satisfaction', current: 68, target: 80, unit: '%', status: 'at-risk', trend: [75, 73, 71, 70, 69, 68] },
    { id: 6, name: 'Change Readiness Index', current: 55, target: 70, unit: '%', status: 'at-risk', trend: [40, 44, 48, 50, 53, 55] },
    { id: 7, name: 'Voluntary Turnover Rate', current: 8, target: 5, unit: '%', status: 'at-risk', trend: [4, 5, 5, 6, 7, 8] },
    { id: 8, name: 'Project Milestone Adherence', current: 78, target: 90, unit: '%', status: 'at-risk', trend: [90, 88, 85, 82, 80, 78] }
  ],

  actions: [
    { id: 1, title: 'Launch AI Champions Programme', priority: 'Critical', owner: 'HR Director', timeline: 'Week 1-2', detail: 'Recruit 10 middle managers as AI Champions. Provide advanced training and clear mandate to lead adoption within their teams. Champions receive 20% time allocation for programme activities.', linkedRisks: [1, 3], linkedKPIs: ['AI Tool Adoption Rate', 'Employee Engagement Score'] },
    { id: 2, title: 'Deploy Weekly Town Hall Communications', priority: 'Critical', owner: 'Change Lead', timeline: 'Week 1 onwards', detail: 'Weekly 30-minute all-hands sessions. First 3 sessions focus on vision and addressing fears. Subsequent sessions celebrate wins and share progress data. All sessions recorded for async viewing.', linkedRisks: [2], linkedKPIs: ['Employee Engagement Score', 'Stakeholder Satisfaction'] },
    { id: 3, title: 'Begin AI Literacy Training Programme', priority: 'High', owner: 'L&D Manager', timeline: 'Week 2-8', detail: '6-week blended learning programme. Week 1-2: AI fundamentals. Week 3-4: tool-specific training. Week 5-6: applied practice with real workflows. Assessment at end of each module.', linkedRisks: [3], linkedKPIs: ['Training Completion Rate', 'AI Tool Adoption Rate'] },
    { id: 4, title: 'Establish Anonymous Feedback Channel', priority: 'High', owner: 'HR Director', timeline: 'Week 1', detail: 'Deploy anonymous pulse survey tool. Weekly 3-question surveys. Monthly detailed sentiment analysis. Results shared transparently with all staff.', linkedRisks: [2, 4], linkedKPIs: ['Employee Engagement Score', 'Stakeholder Satisfaction'] },
    { id: 5, title: 'Create AI Data Governance Policy', priority: 'High', owner: 'Legal & IT', timeline: 'Week 2-4', detail: 'Draft comprehensive AI data governance policy covering data processing, retention, access controls, and GDPR compliance. External legal review before publication.', linkedRisks: [5], linkedKPIs: ['Stakeholder Satisfaction'] },
    { id: 6, title: 'Run 30-Day Quick Win Sprint', priority: 'Medium', owner: 'Project Manager', timeline: 'Week 3-6', detail: 'Identify 5 high-visibility, low-complexity AI automation opportunities. Implement within 30 days. Document time savings and share results organisation-wide.', linkedRisks: [4], linkedKPIs: ['Process Efficiency Gain', 'Change Readiness Index'] },
    { id: 7, title: 'Design Retention Incentive Framework', priority: 'Medium', owner: 'HR Director', timeline: 'Week 4-6', detail: 'Develop retention bonuses and career development incentives for critical roles during transition period. Include AI skill premiums in compensation review.', linkedRisks: [2], linkedKPIs: ['Voluntary Turnover Rate'] }
  ],

  evidence: [
    { id: 1, quote: 'Three of five department heads explicitly raised concerns about their teams being replaced by AI systems within 18 months.', source: 'Obsidian_Group_AI_Call_Notes.docx, Section 3', supports: 'Risk #1: Middle management resistance' },
    { id: 2, quote: 'Employee engagement dropped from 72% to 60% between January and March 2026, the steepest quarterly decline in company history.', source: 'KPI_Metrics.xlsx, Sheet: Engagement', supports: 'Risk #2: Engagement decline, KPI: Employee Engagement Score' },
    { id: 3, quote: 'Only 23% of surveyed employees reported feeling confident using the current AI tools provided.', source: 'Obsidian_Group_AI_Call_Notes.docx, Section 5', supports: 'Risk #3: Skills gap, KPI: AI Tool Adoption Rate' },
    { id: 4, quote: 'The CEO stated: "This transformation is non-negotiable. We need to be AI-first within 12 months or we lose our competitive edge."', source: 'Obsidian_Group_AI_Call_Notes.docx, Section 1', supports: 'Executive Summary: Strong executive sponsorship' },
    { id: 5, quote: 'HR reported that voluntary turnover increased from 4% to 8% year-over-year, with exit interviews citing "uncertainty about future role" as the primary reason.', source: 'KPI_Metrics.xlsx, Sheet: Turnover', supports: 'KPI: Voluntary Turnover Rate, Action #7' },
    { id: 6, quote: 'The previous digital transformation initiative in 2024 ran 3 months over schedule due to insufficient change management support.', source: 'Obsidian_Group_AI_Call_Notes.docx, Section 7', supports: 'Risk #4: Timeline slippage' },
    { id: 7, quote: 'IT Director confirmed infrastructure can support AI workloads but flagged integration with legacy ERP system as a 6-week dependency.', source: 'Obsidian_Group_AI_Call_Notes.docx, Section 4', supports: 'Stakeholder: IT Department assessment' },
    { id: 8, quote: 'Client-facing teams reported no awareness of the upcoming changes, raising risk of inconsistent messaging during transition.', source: 'Obsidian_Group_AI_Call_Notes.docx, Section 6', supports: 'Stakeholder: External Clients, Action #2' },
    { id: 9, quote: 'Process efficiency measurements show 12% improvement in pilot department after 8 weeks of AI tool usage.', source: 'KPI_Metrics.xlsx, Sheet: Efficiency', supports: 'KPI: Process Efficiency Gain, Action #6' },
    { id: 10, quote: 'Legal team identified 4 GDPR compliance gaps in the proposed AI data processing pipeline that must be addressed before full rollout.', source: 'Obsidian_Group_AI_Call_Notes.docx, Section 8', supports: 'Risk #5: Data privacy concerns, Action #5' }
  ]
}
