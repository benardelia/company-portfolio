import { company, nav, published, socials } from '../data/site'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-tide text-mist">
      <div className="mx-auto max-w-7xl border-t border-mist/10 px-5 py-12 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-mist/65">{company.location}</p>
          </div>

          <div className="flex gap-16">
            <nav aria-label="Footer">
              <h2 className="text-sm text-mist/55">Site</h2>
              <ul className="mt-3 space-y-2">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-mist/80 hover:text-mist">
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="/lost-in-the-maze/privacy/" className="text-mist/80 hover:text-mist">
                    Lost in the Maze privacy
                  </a>
                </li>
              </ul>
            </nav>
            <div>
              <h2 className="text-sm text-mist/55">Follow</h2>
              <ul className="mt-3 space-y-2">
                {published(socials).map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="text-mist/80 hover:text-mist">
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-mist/10 pt-6 text-sm text-mist/55 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}
          </p>
          <a href={`mailto:${company.email}`} className="hover:text-mist">
            {company.email}
          </a>
        </div>
      </div>
    </footer>
  )
}
