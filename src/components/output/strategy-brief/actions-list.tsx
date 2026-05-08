'use client'

import { useMemo, useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { priorityBadgeClass } from '@/lib/badge-variants'
import type { Action } from '@/types'

interface ActionsListProps {
  actions: Action[]
}

function sortByPriority(actions: Action[]): Action[] {
  const order = { Critical: 0, High: 1, Medium: 2 }
  return [...actions].sort((a, b) => (order[a.priority] ?? 3) - (order[b.priority] ?? 3))
}

export function ActionsList({ actions }: ActionsListProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const sorted = useMemo(() => sortByPriority(actions), [actions])

  return (
    <div className="flex flex-col gap-3">
      {sorted.map(action => (
        <Card key={action.id}>
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-col gap-1">
                <span className="font-bold text-sm">{action.title}</span>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>Owner: {action.owner}</span>
                  <span>·</span>
                  <span>{action.timeline}</span>
                </div>
              </div>
              <Badge variant="outline" className={priorityBadgeClass(action.priority)}>
                {action.priority}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="pt-0">
            {action.linkedKPIs.length > 0 && (
              <p className="text-xs text-muted-foreground mb-2">
                Linked KPIs: {action.linkedKPIs.join(', ')}
              </p>
            )}

            <Button
              variant="ghost"
              size="sm"
              className="h-auto px-0 py-1 text-xs text-primary hover:bg-transparent"
              aria-expanded={expandedId === action.id}
              aria-controls={`action-detail-${action.id}`}
              onClick={() => setExpandedId(expandedId === action.id ? null : action.id)}
            >
              {expandedId === action.id ? 'Less' : 'More detail'}
            </Button>

            {expandedId === action.id && (
              <div id={`action-detail-${action.id}`} className="mt-2 rounded-lg bg-muted/50 p-3">
                <p className="text-sm">{action.detail}</p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
