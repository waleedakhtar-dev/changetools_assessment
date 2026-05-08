import { HeroContent } from './hero-content'

export default function LandingPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#1E293B] overflow-hidden">
      {/* Subtle grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <main className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
        <HeroContent />
      </main>
    </div>
  )
}
