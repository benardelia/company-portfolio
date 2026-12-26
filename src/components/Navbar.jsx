import { useEffect, useState } from 'react'
import { nav } from '../data/site'
import Logo from './Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 bg-tide/95 text-mist backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-turmeric focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" aria-label="Akiliunde, back to top">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-[15px] text-mist/75 transition-colors hover:text-mist">
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-turmeric px-5 py-2 text-[15px] font-medium text-ink transition-colors hover:bg-mist"
          >
            Start a project
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span className={`h-0.5 w-6 bg-mist transition-transform ${open ? 'translate-y-1 rotate-45' : ''}`} />
          <span className={`h-0.5 w-6 bg-mist transition-transform ${open ? '-translate-y-1 -rotate-45' : ''}`} />
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Main"
        hidden={!open}
        className="border-t border-mist/10 px-5 pb-5 md:hidden"
      >
        {nav.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block py-3 text-lg text-mist/85">
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-3 block rounded-full bg-turmeric px-5 py-3 text-center font-medium text-ink"
        >
          Start a project
        </a>
      </nav>
    </header>
  )
}
