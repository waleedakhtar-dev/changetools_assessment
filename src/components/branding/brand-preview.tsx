'use client'

interface BrandPreviewProps {
  primaryColor: string
  secondaryColor: string
  logoUrl: string | null
}

export function BrandPreview({ primaryColor, secondaryColor, logoUrl }: BrandPreviewProps) {
  return (
    <div className="overflow-hidden rounded-lg border shadow-sm">
      <div
        className="flex h-8 items-center px-3"
        style={{ backgroundColor: primaryColor }}
      >
        {logoUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoUrl} alt="Logo preview" className="mr-2 h-5 w-auto object-contain" />
        )}
        <span className="text-xs font-medium text-white opacity-80">Brand Preview</span>
      </div>
      <div className="bg-background px-3 py-4">
        <p
          className="text-base font-bold"
          style={{ color: secondaryColor }}
        >
          Sample Slide Title
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          This is how your branded slides will appear.
        </p>
        <ul className="mt-2 flex flex-col gap-1">
          {['Bullet point one', 'Bullet point two'].map((b, i) => (
            <li key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span
                className="size-1.5 rounded-full"
                style={{ backgroundColor: primaryColor }}
              />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
