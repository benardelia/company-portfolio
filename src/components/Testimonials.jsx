// Renders nothing until a testimonial in data/proof.js is published.
export default function Testimonials({ items }) {
  if (items.length === 0) return null

  return (
    <section aria-labelledby="testimonials-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <h2 id="testimonials-title" className="display text-5xl font-semibold md:text-6xl">
          From the people we built for
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {items.map((t) => (
            <figure key={t.name} className="flex flex-col border-t-2 border-tide pt-6">
              <blockquote className="text-xl leading-snug">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.avatar && <img src={t.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />}
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-sm text-ink/65">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
