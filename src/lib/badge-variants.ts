const BADGE_COLORS = {
  red: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-800',
  amber: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800',
  green: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-300 dark:border-green-800',
  blue: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800',
  purple: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800',
  purpleLight: 'bg-purple-50 text-purple-700 border-purple-100 dark:bg-purple-900 dark:text-purple-300 dark:border-purple-800',
  muted: 'bg-muted text-muted-foreground border-border',
} as const

export type BadgeColor = keyof typeof BADGE_COLORS

export function badgeClass(color: BadgeColor): string {
  return BADGE_COLORS[color]
}

export function severityBadgeClass(level: string): string {
  switch (level) {
    case 'High': return BADGE_COLORS.red
    case 'Medium': return BADGE_COLORS.amber
    default: return BADGE_COLORS.green
  }
}

export function statusBadgeClass(status: string): string {
  switch (status) {
    case 'on-track': return BADGE_COLORS.green
    case 'at-risk': return BADGE_COLORS.amber
    case 'off-track': return BADGE_COLORS.red
    default: return BADGE_COLORS.muted
  }
}

export function priorityBadgeClass(priority: string): string {
  switch (priority) {
    case 'Critical': return BADGE_COLORS.red
    case 'High': return BADGE_COLORS.amber
    case 'Medium': return BADGE_COLORS.blue
    default: return BADGE_COLORS.muted
  }
}

export function influenceBadgeClass(influence: string): string {
  switch (influence) {
    case 'High': return BADGE_COLORS.purple
    case 'Medium': return BADGE_COLORS.purpleLight
    default: return BADGE_COLORS.muted
  }
}

export function sentimentBadgeClass(sentiment: string): string {
  switch (sentiment) {
    case 'Positive': return BADGE_COLORS.green
    case 'Neutral': return BADGE_COLORS.amber
    default: return BADGE_COLORS.red
  }
}

export function confidenceBadgeClass(confidence: number): { label: string; className: string } {
  if (confidence >= 80) return { label: 'High Confidence', className: BADGE_COLORS.green }
  if (confidence >= 60) return { label: 'Medium Confidence', className: BADGE_COLORS.amber }
  return { label: 'Low Confidence', className: BADGE_COLORS.red }
}
