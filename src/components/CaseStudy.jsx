import { useEffect, useId, useRef, useState } from 'react'
import Cover from './Cover'

function isExternal(link) {
  return /^https?:\/\//.test(link)
}

function tabsFor(project) {
  const tabs = []
  if (project.problem || project.solution || project.impact) tabs.push({ id: 'overview', label: 'Overview' })
  if (project.architecture.length) tabs.push({ id: 'architecture', label: 'How it works' })
  if (project.stack.length) tabs.push({ id: 'stack', label: 'Stack' })
  if (project.link) tabs.push({ id: 'preview', label: 'Live product' })
  return tabs
}

function Overview({ project }) {
  const metrics = project.metrics.filter((m) => m.verified)
  const parts = [
    ['The problem', project.problem],
    ['What we built', project.solution],
    ['Where it is now', project.impact],
  ].filter(([, text]) => text)

  return (
    <div className="space-y-10">
      {parts.map(([heading, text]) => (
        <section key={heading}>
          <h3 className="text-xl font-semibold">{heading}</h3>
          <p className="mt-3 max-w-prose text-[17px] leading-relaxed text-ink/80">{text}</p>
        </section>
      ))}
      {metrics.length > 0 && (
        <dl className="grid grid-cols-2 gap-6 border-t border-line pt-8">
          {metrics.map((m) => (
            <div key={m.label}>
              <dt className="text-sm text-ink/65">{m.label}</dt>
              <dd className="display mt-1 text-4xl font-semibold">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}

function Architecture({ project }) {
  return (
    <ol className="relative space-y-0">
      {project.architecture.map((node, i) => (
        <li key={node.part} className="relative grid grid-cols-[1.5rem_1fr] gap-4 pb-8 last:pb-0">
          {/* Connector: the parts feed into each other in this order. */}
          {i < project.architecture.length - 1 && (
            <span className="absolute top-6 bottom-0 left-[0.6875rem] w-px bg-line" aria-hidden="true" />
          )}
          <span
            className="mt-1.5 h-6 w-6 rounded-full border-2 border-tide"
            style={{ backgroundColor: project.accent }}
            aria-hidden="true"
          />
          <div>
            <h3 className="text-lg font-semibold">{node.part}</h3>
            <p className="mt-1 max-w-prose leading-relaxed text-ink/75">{node.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

function Stack({ project }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {project.stack.map((tech) => (
        <li key={tech} className="rounded-lg border border-line bg-white/60 px-4 py-2.5 font-medium">
          {tech}
        </li>
      ))}
    </ul>
  )
}

function Preview({ project }) {
  const [loaded, setLoaded] = useState(false)
  const external = isExternal(project.link)

  return (
    <div>
      {project.preview === 'iframe' ? (
        <div className="overflow-hidden rounded-xl border border-line bg-white">
          <div className="flex items-center gap-2 border-b border-line px-4 py-2.5 text-sm text-ink/60">
            <span className="h-2.5 w-2.5 rounded-full bg-line" aria-hidden="true" />
            <span className="truncate">{project.link.replace(/^https?:\/\//, '')}</span>
          </div>
          {loaded ? (
            <iframe
              src={project.link}
              title={`${project.title}, live site`}
              className="h-[60vh] w-full"
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex h-[40vh] flex-col items-center justify-center gap-4 p-6 text-center">
              <p className="max-w-sm text-ink/70">The live site loads inside this frame. It is the real product, not a recording.</p>
              <button
                type="button"
                onClick={() => setLoaded(true)}
                className="on-light rounded-full bg-ink px-5 py-2.5 font-medium text-mist hover:bg-mangrove"
              >
                Load the live site here
              </button>
            </div>
          )}
        </div>
      ) : (
        <p className="max-w-prose text-[17px] leading-relaxed text-ink/75">
          {project.slug === 'scribesign-ai'
            ? 'ScribeSign uses your camera, so it opens in its own tab where your browser can ask for permission.'
            : `${project.title} opens in its own page.`}
        </p>
      )}
      <a
        href={project.link}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        className="on-light mt-6 inline-block font-medium text-mangrove underline decoration-mangrove/30 underline-offset-4 hover:decoration-mangrove"
      >
        Open {project.title}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    </div>
  )
}

const panels = { overview: Overview, architecture: Architecture, stack: Stack, preview: Preview }

export default function CaseStudy({ project, onClose, onAsk }) {
  const dialogRef = useRef(null)
  const scrollRef = useRef(null)
  const closeRef = useRef(null)
  const openerRef = useRef(null)
  const [shown, setShown] = useState(project)
  const [tab, setTab] = useState('overview')
  const [progress, setProgress] = useState(0)
  const baseId = useId()

  // Keep the last project on screen while the dialog slides out.
  if (project && project !== shown) {
    setShown(project)
    setTab(tabsFor(project)[0]?.id ?? 'overview')
    setProgress(0)
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) {
      openerRef.current = document.activeElement
      dialog.showModal()
      scrollRef.current?.scrollTo(0, 0)
      closeRef.current?.focus()
    } else if (!project && dialog.open) {
      dialog.close()
    }
  }, [project])

  useEffect(() => {
    const dialog = dialogRef.current
    const onCloseEvent = () => {
      // Return focus to whatever opened the dialog, if it is still on the page.
      const opener = openerRef.current
      if (opener && opener !== document.body && opener.isConnected) opener.focus({ preventScroll: true })
      openerRef.current = null
      onClose()
    }
    dialog?.addEventListener('close', onCloseEvent)
    return () => dialog?.removeEventListener('close', onCloseEvent)
  }, [onClose])

  const onScroll = (e) => {
    const el = e.currentTarget
    const max = el.scrollHeight - el.clientHeight
    setProgress(max > 0 ? el.scrollTop / max : 0)
  }

  if (!shown) return <dialog ref={dialogRef} className="case-study" aria-label="Case study" />

  const tabs = tabsFor(shown)
  const Panel = panels[tab] ?? Overview

  const onTabKey = (e) => {
    const i = tabs.findIndex((t) => t.id === tab)
    let next = null
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length
    if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = tabs.length - 1
    if (next === null) return
    e.preventDefault()
    setTab(tabs[next].id)
    document.getElementById(`${baseId}-tab-${tabs[next].id}`)?.focus()
  }

  return (
    <dialog
      ref={dialogRef}
      className="case-study on-light"
      aria-labelledby={`${baseId}-title`}
      onClick={(e) => {
        // A click on the backdrop lands on the dialog element itself.
        if (e.target === dialogRef.current) dialogRef.current.close()
      }}
    >
      <div ref={scrollRef} onScroll={onScroll} className="h-full overflow-y-auto overscroll-contain">
        <div className="sticky top-0 z-10 bg-mist/95 backdrop-blur">
          <div className="flex items-center justify-between gap-4 px-5 py-3 md:px-10">
            <p className="truncate font-medium">{shown.title}</p>
            <button
              ref={closeRef}
              type="button"
              onClick={() => dialogRef.current.close()}
              className="rounded-full border border-ink/20 px-4 py-1.5 text-sm font-medium hover:border-ink"
            >
              Close
            </button>
          </div>
          <div
            className="h-0.5 origin-left bg-turmeric"
            style={{ transform: `scaleX(${progress})` }}
            role="progressbar"
            aria-label="Reading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
          />
        </div>

        <Cover project={shown} className="aspect-[2/1] md:aspect-[5/2]" />

        <div className="px-5 pt-8 pb-16 md:px-10">
          <p className="text-[15px] text-mangrove">
            {shown.kind}, {shown.sector.toLowerCase()}
          </p>
          <h2 id={`${baseId}-title`} className="display mt-2 text-5xl font-semibold md:text-6xl">
            {shown.title}
          </h2>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-ink/80">{shown.summary}</p>

          {tabs.length > 0 && (
            <>
              <div
                role="tablist"
                aria-label={`${shown.title} details`}
                onKeyDown={onTabKey}
                className="mt-10 flex gap-1 overflow-x-auto border-b border-line"
              >
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    id={`${baseId}-tab-${t.id}`}
                    type="button"
                    role="tab"
                    aria-selected={tab === t.id}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={tab === t.id ? 0 : -1}
                    onClick={() => setTab(t.id)}
                    className={`-mb-px shrink-0 border-b-2 px-4 py-3 font-medium transition-colors ${
                      tab === t.id ? 'border-tide text-ink' : 'border-transparent text-ink/65 hover:text-ink'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div
                id={`${baseId}-panel`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-${tab}`}
                tabIndex={0}
                className="pt-8"
              >
                <Panel project={shown} />
              </div>
            </>
          )}

          <div className="mt-14 rounded-2xl bg-tide p-7 text-mist md:p-9">
            <h3 className="text-2xl font-semibold">Need something like {shown.title}?</h3>
            <p className="mt-2 max-w-prose text-mist/75">Tell us what you are building. We fill in the form for you.</p>
            <button
              type="button"
              onClick={() => {
                // Close first: the browser returns focus to the opener,
                // then onAsk moves focus on to the contact form.
                dialogRef.current.close()
                onAsk(shown)
              }}
              className="mt-6 rounded-full bg-turmeric px-5 py-2.5 font-medium text-ink hover:bg-mist"
            >
              Ask about a similar project
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
