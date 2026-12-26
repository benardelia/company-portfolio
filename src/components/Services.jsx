import { flushSync } from 'react-dom'
import { useState } from 'react'
import { serviceGroups, services } from '../data/services'

function withTransition(update) {
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update()
    return
  }
  document.startViewTransition(() => flushSync(update))
}

export default function Services({ projects, onAsk, onOpen }) {
  const [group, setGroup] = useState('all')
  const visible = group === 'all' ? services : services.filter((s) => s.groups.includes(group))
  const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]))

  return (
    <section id="services" aria-labelledby="services-title" className="bg-white/55 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-2xl">
          <h2 id="services-title" className="display text-5xl font-semibold md:text-6xl">
            What we can build for you
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-ink/70">
            Pick an area to see what a project usually includes. One team takes it from first sketch to production and
            keeps it running.
          </p>
        </div>

        <div role="group" aria-label="Filter services" className="mt-10 flex flex-wrap gap-2">
          {serviceGroups.map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={group === g.id}
              onClick={() => withTransition(() => setGroup(g.id))}
              className={`on-light rounded-full border px-4 py-2 text-[15px] font-medium transition-colors ${
                group === g.id ? 'border-tide bg-tide text-mist' : 'border-ink/20 text-ink/75 hover:border-ink'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'service' : 'services'} shown
        </p>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {visible.map((s) => {
            const example = s.example && projectBySlug[s.example]
            return (
              <li
                key={s.id}
                className="flex flex-col bg-mist p-7"
                style={{ viewTransitionName: `service-${s.id}` }}
              >
                <h3 className="text-2xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/75">{s.description}</p>

                <h4 className="mt-6 text-sm font-semibold text-ink/65">You usually get</h4>
                <ul className="mt-2 space-y-1.5">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex gap-2.5 text-[15px]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-turmeric" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-7">
                  <button
                    type="button"
                    onClick={() => onAsk({ service: s.id })}
                    className="on-light rounded-full bg-ink px-4 py-2 text-[15px] font-medium text-mist hover:bg-mangrove"
                  >
                    Ask about this<span className="sr-only">: {s.title}</span>
                  </button>
                  {example && (
                    <button
                      type="button"
                      onClick={() => onOpen(example.slug)}
                      className="on-light text-[15px] font-medium text-mangrove underline decoration-mangrove/30 underline-offset-4 hover:decoration-mangrove"
                    >
                      See {example.title}
                    </button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
