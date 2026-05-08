'use client'

import { useBranding } from '@/contexts/branding-context'
import type { SlideContent } from '@/types'

interface SlideCardProps {
  slide: SlideContent
  index: number
  total: number
}

export function SlideCard({ slide, index, total }: SlideCardProps) {
  const { primaryColor, secondaryColor, logoUrl } = useBranding()

  const isTitleSlide = slide.type === 'title'

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`Slide ${index + 1} of ${total}: ${slide.title}`}
      className="relative aspect-video w-full overflow-hidden rounded-xl border bg-card shadow-sm"
    >
      {!isTitleSlide && (
        <div
          className="flex h-10 items-center px-4"
          style={{ backgroundColor: primaryColor }}
        >
          {logoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt="Logo" className="mr-2 h-6 w-auto object-contain" />
          )}
        </div>
      )}

      {isTitleSlide ? (
        <div className="flex h-full flex-col items-center justify-center gap-3 px-8 text-center">
          {logoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt="Logo" className="mb-2 h-12 w-auto object-contain" />
          )}
          <h1
            className="text-2xl font-bold"
            style={{ color: secondaryColor }}
          >
            {slide.title}
          </h1>
          <p className="text-base text-muted-foreground">{slide.content}</p>
          {slide.bullets && slide.bullets.length > 0 && (
            <div className="mt-2 flex flex-col gap-1">
              {slide.bullets.map((b, i) => (
                <span key={i} className="text-sm text-muted-foreground">{b}</span>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3 px-5 py-3 overflow-hidden" style={{ height: 'calc(100% - 2.5rem)' }}>
          <h2 className="text-lg font-semibold" style={{ color: secondaryColor }}>
            {slide.title}
          </h2>
          <p className="text-sm text-foreground/80 leading-relaxed">{slide.content}</p>
          {slide.bullets && slide.bullets.length > 0 && (
            <ul className="flex flex-col gap-1.5 overflow-y-auto">
              {slide.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: primaryColor }}
                  />
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
