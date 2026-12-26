import { company } from '../data/site'

// Only facts the page itself can back up. The number counts the
// published case studies below.
const words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']

export default function Facts({ liveCount }) {
  const count = words[liveCount] ?? String(liveCount)

  return (
    <section aria-label="About Akiliunde" className="border-b border-line">
      <p className="mx-auto max-w-7xl px-5 py-10 text-2xl leading-snug font-medium tracking-tight text-ink/85 md:px-10 md:py-14 md:text-4xl">
        {count} products live, from a job board to a sign language translator. Based in {company.location.split(',')[0]},
        working in {company.timezone}. {company.responseTime}
      </p>
    </section>
  )
}
