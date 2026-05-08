import type { SlideContent } from '@/types'

interface BrandingOptions {
  primaryColor: string
  secondaryColor: string
  logoUrl: string | null
}

export async function generatePptx(slides: SlideContent[], branding: BrandingOptions) {
  const PptxGenJS = (await import('pptxgenjs')).default
  const pres = new PptxGenJS()

  pres.layout = 'LAYOUT_WIDE'

  for (const slide of slides) {
    const s = pres.addSlide()
    const isTitleSlide = slide.type === 'title'

    if (!isTitleSlide) {
      // Header bar
      s.addShape(pres.ShapeType.rect, {
        x: 0,
        y: 0,
        w: '100%',
        h: 0.6,
        fill: { color: branding.primaryColor.replace('#', '') },
        line: { type: 'none' },
      })
    }

    if (isTitleSlide) {
      // Centered title slide
      s.addText(slide.title, {
        x: 1,
        y: 2.0,
        w: 8,
        h: 1.2,
        fontSize: 32,
        bold: true,
        color: branding.secondaryColor.replace('#', ''),
        align: 'center',
      })

      s.addText(slide.content, {
        x: 1,
        y: 3.4,
        w: 8,
        h: 0.6,
        fontSize: 16,
        color: '555555',
        align: 'center',
      })

      if (slide.bullets && slide.bullets.length > 0) {
        s.addText(slide.bullets.join('  ·  '), {
          x: 1,
          y: 4.1,
          w: 8,
          h: 0.5,
          fontSize: 12,
          color: '888888',
          align: 'center',
        })
      }
    } else {
      // Title
      s.addText(slide.title, {
        x: 0.3,
        y: 0.7,
        w: 9,
        h: 0.6,
        fontSize: 20,
        bold: true,
        color: branding.secondaryColor.replace('#', ''),
      })

      // Content
      s.addText(slide.content, {
        x: 0.3,
        y: 1.4,
        w: 9,
        h: 0.5,
        fontSize: 12,
        color: '444444',
      })

      // Bullets
      if (slide.bullets && slide.bullets.length > 0) {
        s.addText(
          slide.bullets.map(b => ({ text: b, options: { bullet: { type: 'bullet' } } })),
          {
            x: 0.3,
            y: 2.0,
            w: 9,
            h: 3.0,
            fontSize: 11,
            color: '333333',
            bullet: { type: 'bullet' },
          }
        )
      }
    }
  }

  await pres.writeFile({ fileName: 'ChangeTools-Strategy-Brief.pptx' })
}
