'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { BrandingState } from '@/types'

const STORAGE_KEY = 'changetools-branding'

const DEFAULT_PRIMARY = '#1A7A6D'
const DEFAULT_SECONDARY = '#1E293B'

interface StoredBranding {
  primaryColor?: string
  secondaryColor?: string
  logoBase64?: string
}

interface BrandingContextValue extends BrandingState {
  setPrimaryColor: (color: string) => void
  setSecondaryColor: (color: string) => void
  setLogo: (file: File | null) => void
  reset: () => void
}

const BrandingContext = createContext<BrandingContextValue | null>(null)

function persist(data: StoredBranding) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // ignore storage errors
  }
}

function getStored(): StoredBranding {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as StoredBranding) : {}
  } catch {
    return {}
  }
}

export function BrandingProvider({ children }: { children: ReactNode }) {
  const [primaryColor, setPrimaryColorState] = useState(DEFAULT_PRIMARY)
  const [secondaryColor, setSecondaryColorState] = useState(DEFAULT_SECONDARY)
  const [logo, setLogoState] = useState<File | null>(null)
  const [logoUrl, setLogoUrl] = useState<string | null>(null)

  /* eslint-disable react-hooks/set-state-in-effect -- hydrate from localStorage after SSR */
  useEffect(() => {
    const stored = getStored()
    if (stored.primaryColor) setPrimaryColorState(stored.primaryColor)
    if (stored.secondaryColor) setSecondaryColorState(stored.secondaryColor)
    if (stored.logoBase64) setLogoUrl(stored.logoBase64)
  }, [])
  /* eslint-enable react-hooks/set-state-in-effect */

  function setPrimaryColor(color: string) {
    setPrimaryColorState(color)
    const stored = getStored()
    persist({ ...stored, primaryColor: color })
  }

  function setSecondaryColor(color: string) {
    setSecondaryColorState(color)
    const stored = getStored()
    persist({ ...stored, secondaryColor: color })
  }

  function setLogo(file: File | null) {
    if (file) {
      setLogoState(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        const base64 = e.target?.result as string
        setLogoUrl(base64)
        const stored = getStored()
        persist({ ...stored, logoBase64: base64 })
      }
      reader.readAsDataURL(file)
    } else {
      setLogoState(null)
      setLogoUrl(null)
      const stored = getStored()
      const { logoBase64: _, ...rest } = stored
      persist(rest)
    }
  }

  function reset() {
    setPrimaryColorState(DEFAULT_PRIMARY)
    setSecondaryColorState(DEFAULT_SECONDARY)
    setLogoState(null)
    setLogoUrl(null)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  return (
    <BrandingContext.Provider
      value={{
        primaryColor,
        secondaryColor,
        logo,
        logoUrl,
        setPrimaryColor,
        setSecondaryColor,
        setLogo,
        reset
      }}
    >
      {children}
    </BrandingContext.Provider>
  )
}

export function useBranding(): BrandingContextValue {
  const ctx = useContext(BrandingContext)
  if (!ctx) throw new Error('useBranding must be used within a BrandingProvider')
  return ctx
}
