'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { Button } from '@/components/ui/button'
import { SlideCard } from './slide-card'
import { mockSlides } from '@/data/mock-slides'
import { useBranding } from '@/contexts/branding-context'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon, ArrowRight01Icon, Download01Icon } from '@hugeicons/core-free-icons'
import { cn } from '@/lib/utils'

export function SlidePreview() {
  const { primaryColor, secondaryColor, logoUrl } = useBranding()
  const [emblaRef, emblaApi] = useEmblaCarousel()
  const [currentSlide, setCurrentSlide] = useState(0)
  const slides = mockSlides

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setCurrentSlide(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi, onSelect])

  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        emblaApi?.scrollPrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        emblaApi?.scrollNext()
      }
    }
    el.addEventListener('keydown', handleKeyDown)
    return () => el.removeEventListener('keydown', handleKeyDown)
  }, [emblaApi])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo = useCallback((idx: number) => emblaApi?.scrollTo(idx), [emblaApi])

  async function handleDownload() {
    const { generatePptx } = await import('@/lib/generate-pptx')
    await generatePptx(slides, { primaryColor, secondaryColor, logoUrl })
  }

  return (
    <div
      ref={carouselRef}
      tabIndex={0}
      className="mx-auto flex max-w-[900px] flex-col gap-4 outline-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Slide deck preview"
    >
      <div className="overflow-hidden rounded-xl" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, i) => (
            <div key={slide.id} className="min-w-0 flex-[0_0_100%]">
              <SlideCard slide={slide} index={i} total={slides.length} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-sm" onClick={scrollPrev} aria-label="Previous slide">
            <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} />
          </Button>
          <span className="min-w-[80px] text-center text-sm text-muted-foreground">
            Slide {currentSlide + 1} of {slides.length}
          </span>
          <Button variant="outline" size="icon-sm" onClick={scrollNext} aria-label="Next slide">
            <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
          </Button>
        </div>

        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => scrollTo(i)}
              className="flex items-center justify-center size-6"
            >
              <span
                className={cn(
                  'size-2 rounded-full transition-colors',
                  i === currentSlide ? 'bg-primary' : 'bg-muted-foreground/30 hover:bg-muted-foreground/60'
                )}
              />
            </button>
          ))}
        </div>

        <Button onClick={handleDownload} size="sm" className="gap-2">
          <HugeiconsIcon icon={Download01Icon} strokeWidth={2} className="size-4" />
          Download PPTX
        </Button>
      </div>
    </div>
  )
}
