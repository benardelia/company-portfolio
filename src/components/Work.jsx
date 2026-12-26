import { useEffect, useRef, useState } from 'react'
import { useInView } from '../hooks/motion'
import Cover from './Cover'

function isExternal(link) {
  return /^https?:\/\//.test(link)
}

function WorkRow({ project, onOpen, rowRef }) {
  const [ref, inView] = useInView()

  return (
    <article
      ref={(el) => {
        ref.current = el
        rowRef(el)
      }}
      data-slug={project.slug}
      aria-labelledby={`work-${project.slug}`}
      className={`reveal grid gap-6 border-t border-line py-10 first:border-t-0 first:pt-0 md:grid-cols-[1fr_1.1fr] md:gap-10 md:py-14 ${inView ? 'is-in' : ''}`}
    >
      <button
        type="button"
        onClick={() => onOpen(project.slug)}
        className="on-light group block overflow-hidden rounded-xl text-left"
        aria-label={`Open the ${project.title} case study`}
      >
        <Cover
          project={project}
          className="aspect-[5/4] transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex flex-col">
        <p className="text-[15px] text-mangrove">
          {project.kind}, {project.sector.toLowerCase()}
        </p>
        <h3 id={`work-${project.slug}`} className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
          {project.title}
        </h3>
        <p className="mt-4 max-w-prose text-[17px] leading-relaxed text-ink/75">{project.summary}</p>

        {project.stack.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-md bg-ink/[0.06] px-2.5 py-1 text-sm text-ink/75">
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            className="on-light rounded-full bg-ink px-5 py-2.5 font-medium text-mist transition-colors hover:bg-mangrove"
          >
            Read the case study
          </button>
          {project.link && (
            <a
              href={project.link}
              {...(isExternal(project.link) ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="on-light font-medium text-mangrove underline decoration-mangrove/30 underline-offset-4 hover:decoration-mangrove"
            >
              Visit the live product
              {isExternal(project.link) && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Work({ projects, onOpen }) {
  const [active, setActive] = useState(projects[0]?.slug)
  const rows = useRef(new Map())

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.dataset.slug)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    rows.current.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [projects])

  const activeIndex = Math.max(0, projects.findIndex((p) => p.slug === active))

  return (
    <section id="work" aria-labelledby="work-title" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-16 md:px-10">
        <div className="md:sticky md:top-28 md:self-start">
          <h2 id="work-title" className="display text-5xl font-semibold md:text-6xl">
            Work
          </h2>
          <p className="mt-5 max-w-sm text-[17px] leading-relaxed text-ink/70">
            Products we designed, built and shipped, all live today. Open one to see the problem, how it works and
            what it runs on.
          </p>

          <ol className="mt-10 hidden border-l border-line md:block" aria-label="Projects on this page">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <a
                  href={`#work-${p.slug}`}
                  onClick={(e) => {
                    e.preventDefault()
                    rows.current.get(p.slug)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  }}
                  aria-current={i === activeIndex ? 'true' : undefined}
                  className={`on-light -ml-px block border-l-2 py-2 pl-4 transition-colors ${
                    i === activeIndex ? 'border-turmeric font-medium text-ink' : 'border-transparent text-ink/65 hover:text-ink'
                  }`}
                >
                  {p.title}
                </a>
              </li>
            ))}
          </ol>
        </div>

        <div>
          {projects.map((project) => (
            <WorkRow
              key={project.slug}
              project={project}
              onOpen={onOpen}
              rowRef={(el) => {
                if (el) rows.current.set(project.slug, el)
                else rows.current.delete(project.slug)
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
