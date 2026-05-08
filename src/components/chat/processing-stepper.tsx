'use client'

import { motion, AnimatePresence } from 'motion/react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CheckmarkCircle02Icon, Loading03Icon } from '@hugeicons/core-free-icons'
import type { ProcessingStep } from '@/types'
import { cn } from '@/lib/utils'
import { useMediaQuery } from '@/hooks/use-mobile'

interface ProcessingStepperProps {
  steps: ProcessingStep[]
  isComplete: boolean
  summaryText: string
}

export function ProcessingStepper({ steps, isComplete, summaryText }: ProcessingStepperProps) {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  if (isComplete) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground py-1">
        <HugeiconsIcon icon={CheckmarkCircle02Icon} size={16} className="text-primary" />
        <span>{summaryText}</span>
      </div>
    )
  }

  if (steps.length === 0) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground py-1">
        <HugeiconsIcon icon={Loading03Icon} size={14} className="animate-spin" />
        <span>Processing...</span>
      </div>
    )
  }

  return (
    <div className="space-y-2 py-1" aria-live="polite" role="status">
      <AnimatePresence>
        {steps.map((step, i) => {
          const isActive = i === steps.length - 1
          return (
            <motion.div
              key={step.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={cn(
                'flex items-center gap-2 text-sm',
                isActive ? 'text-foreground' : 'text-muted-foreground'
              )}
              aria-current={isActive ? 'step' : undefined}
              aria-label={!isActive ? `${step.label} (completed)` : undefined}
            >
              {isActive ? (
                <HugeiconsIcon icon={Loading03Icon} size={14} className="animate-spin" />
              ) : (
                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} className="text-primary" />
              )}
              <span className="font-medium">{step.label}</span>
              <span className="text-muted-foreground text-xs">{step.description}</span>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
