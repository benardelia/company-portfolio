import { lazy, Suspense, useCallback, useState } from 'react'
import { useReducedMotion } from '../hooks/motion'

const HeroShader = lazy(() => import('./HeroShader'))

const lines = ['Software built', 'in Dar es Salaam,', 'used across', 'East Africa.']

export default function Hero() {
  const reduced = useReducedMotion()
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])

  return (
    <section
      id="top"
      className="relative isolate -mt-px overflow-hidden bg-tide text-mist"
      aria-labelledby="hero-title"
    >
      {/* Static fallback when WebGL is missing; the canvas covers it once drawn. */}
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,#1b4a4d_0%,#0f2e35_60%)]"
        aria-hidden="true"
      />
      <div className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
        <Suspense fallback={null}>
          <HeroShader animate={!reduced} onReady={onReady} />
        </Suspense>
      </div>
      {/* Wash behind the text so contour lines never cut through it. */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(15_46_53/0.85)_0%,rgb(15_46_53/0.35)_45%,transparent_75%),linear-gradient(to_right,rgb(15_46_53/0.55),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="mx-auto flex min-h-[min(calc(100svh-4.5rem),60rem)] max-w-7xl flex-col justify-end px-5 pt-24 pb-14 md:px-10 md:pb-20">
        <h1
          id="hero-title"
          className="display max-w-[14ch] text-[clamp(3rem,9vw,8.5rem)] font-semibold"
        >
          {lines.map((line, i) => (
            <span key={line} className="rise-line">
              <span style={{ animationDelay: `${120 + i * 90}ms` }}>{line}</span>
            </span>
          ))}
        </h1>

        <div className="fade-in mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between" style={{ animationDelay: '650ms' }}>
          <p className="max-w-xl text-lg leading-relaxed text-mist/80 md:text-xl">
            Akiliunde is a small team of engineers and designers. We design, build and run web platforms, mobile apps,
            AI tools and WhatsApp bots, and we stay on after launch.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="rounded-full bg-turmeric px-6 py-3.5 font-medium text-ink transition-colors hover:bg-mist"
            >
              Start a project
            </a>
            <a
              href="#work"
              className="rounded-full border border-mist/30 px-6 py-3.5 font-medium text-mist transition-colors hover:border-mist"
            >
              See our work
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
