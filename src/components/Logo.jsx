// Wordmark with a small contour mark, echoing the hero field.
export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="#F2B33D" />
        <path
          d="M5 19c3-4 6-4 9 0s6 4 9 0 4-3 4-3M5 13c3-4 6-4 9 0s6 4 9 0 4-3 4-3"
          fill="none"
          stroke="#0F2E35"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-xl font-semibold tracking-tight">akiliunde</span>
    </span>
  )
}
