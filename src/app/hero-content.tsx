'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, type Variants } from 'motion/react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon, File01Icon, Analytics01Icon, PresentationBarChart01Icon } from '@hugeicons/core-free-icons'

const features = [
  { icon: File01Icon, text: 'Upload documents - DOCX, XLSX, PDF' },
  { icon: Analytics01Icon, text: 'AI-generated strategy briefs with risks & KPIs' },
  { icon: PresentationBarChart01Icon, text: 'Branded slide decks, ready to present' },
]

const stagger: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      delay: 0.15 + i * 0.12,
      duration: 0.5,
      ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
    },
  }),
}

export function HeroContent() {
  return (
    <>
      {/* Monogram */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="size-20 flex items-center justify-center"
      >
        <Image
          src="/logo.png"
          alt="Obsidian Group"
          width={80}
          height={80}
          className="size-20 object-contain drop-shadow-lg"
          priority
        />
      </motion.div>

      {/* Heading */}
      <motion.h1
        custom={1}
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="font-heading text-5xl md:text-6xl font-bold tracking-tight text-white"
      >
        ChangeTools
      </motion.h1>

      {/* Tagline */}
      <motion.p
        custom={2}
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="max-w-md text-white/60 text-lg"
      >
        AI-powered strategy analysis for change management
      </motion.p>

      {/* Feature bullets */}
      <motion.div
        custom={3}
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="flex flex-col gap-3 mt-2"
      >
        {features.map((f, i) => (
          <div key={i} className="flex items-center gap-3 text-white/50 text-sm">
            <HugeiconsIcon icon={f.icon} size={16} className="shrink-0" />
            <span>{f.text}</span>
          </div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        custom={4}
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="mt-2"
      >
        <Link
          href="/app"
          className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-lg text-sm font-semibold tracking-wide uppercase hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors"
        >
          Start Analysing
          <HugeiconsIcon
            icon={ArrowRight02Icon}
            size={16}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </motion.div>
    </>
  )
}
