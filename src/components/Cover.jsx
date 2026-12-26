// Procedural cover: contour rings in the project's accent colour.
// Stands in for real screenshots until those are added.

function seed(slug) {
  let h = 0
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return h
}

export default function Cover({ project, className = '' }) {
  const h = seed(project.slug)
  const x = 20 + (h % 60)
  const y = 25 + ((h >> 8) % 50)
  const gap = 12 + ((h >> 16) % 8)

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        backgroundColor: project.accent,
        backgroundImage: `repeating-radial-gradient(circle at ${x}% ${y}%, transparent 0 ${gap}px, rgb(15 46 53 / 0.16) ${gap}px ${gap + 1.5}px)`,
      }}
      aria-hidden="true"
    >
      <span className="display absolute bottom-3 left-5 text-[clamp(4rem,12vw,9rem)] font-semibold text-tide/85">
        {project.title.charAt(0)}
      </span>
    </div>
  )
}
