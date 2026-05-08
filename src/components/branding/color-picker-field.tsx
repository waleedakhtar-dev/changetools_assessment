'use client'

import { Chrome } from '@uiw/react-color'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface ColorPickerFieldProps {
  label: string
  value: string
  onChange: (color: string) => void
}

export function ColorPickerField({ label, value, onChange }: ColorPickerFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      <div className="flex items-center gap-2">
        <Popover>
          <PopoverTrigger
            className="size-8 shrink-0 rounded-lg border-2 border-border shadow-sm transition-opacity hover:opacity-80"
            style={{ backgroundColor: value }}
            aria-label={`Pick ${label} color`}
          />
          <PopoverContent className="w-auto p-2" side="bottom" align="start">
            <Chrome
              color={value}
              onChange={(color) => onChange(color.hex)}
            />
          </PopoverContent>
        </Popover>
        <Input
          value={value}
          onChange={e => {
            const v = e.target.value
            if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) onChange(v)
          }}
          className="h-8 font-mono text-sm uppercase"
          maxLength={7}
          aria-label={`${label} hex value`}
        />
      </div>
    </div>
  )
}
