'use client'

import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useBranding } from '@/contexts/branding-context'
import { ColorPickerField } from './color-picker-field'
import { BrandPreview } from './brand-preview'
import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon, CloudUploadIcon } from '@hugeicons/core-free-icons'

interface BrandingSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BrandingSheet({ open, onOpenChange }: BrandingSheetProps) {
  const {
    primaryColor,
    secondaryColor,
    logoUrl,
    setPrimaryColor,
    setSecondaryColor,
    setLogo,
    reset,
  } = useBranding()

  const onDrop = useCallback(
    (accepted: File[]) => {
      if (accepted.length > 0) setLogo(accepted[0])
    },
    [setLogo]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1,
  })

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[360px] overflow-y-auto sm:max-w-[360px]">
        <SheetHeader className="pr-8">
          <SheetTitle>Brand Settings</SheetTitle>
          <SheetDescription>
            Customise colors and logo for generated slides.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-6 px-6 pb-8">
          {/* Logo */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">Logo</span>

            {logoUrl ? (
              <div className="flex items-center gap-3 rounded-lg border p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logoUrl}
                  alt="Logo"
                  className="h-12 w-auto max-w-[120px] rounded object-contain"
                />
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => setLogo(null)}
                  aria-label="Remove logo"
                >
                  <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
                </Button>
              </div>
            ) : (
              <div
                {...getRootProps()}
                role="button"
                tabIndex={0}
                aria-label="Upload logo image"
                className={`flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed px-4 py-6 text-center transition-colors ${
                  isDragActive ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground/50'
                }`}
              >
                <input {...getInputProps()} />
                <HugeiconsIcon icon={CloudUploadIcon} className="size-6 text-muted-foreground" strokeWidth={1.5} />
                <p className="text-xs text-muted-foreground">
                  Drop image or <span className="text-primary">browse</span>
                </p>
              </div>
            )}
          </div>

          <Separator />

          {/* Colors */}
          <div className="flex flex-col gap-4">
            <ColorPickerField
              label="Primary Color"
              value={primaryColor}
              onChange={setPrimaryColor}
            />
            <ColorPickerField
              label="Secondary Color"
              value={secondaryColor}
              onChange={setSecondaryColor}
            />
          </div>

          <Separator />

          {/* Preview */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">Preview</span>
            <BrandPreview
              primaryColor={primaryColor}
              secondaryColor={secondaryColor}
              logoUrl={logoUrl}
            />
          </div>

          <Separator />

          {/* Reset */}
          <Button variant="outline" onClick={reset} className="w-full">
            Reset to Defaults
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
