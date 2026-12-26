// Company-wide facts. Every brand string on the site comes from here.

export const company = {
  name: 'Akiliunde',
  legalName: 'Akiliunde',
  url: 'https://akiliunde.com',
  description:
    'Akiliunde is a software studio in Dar es Salaam. We design, build and run web platforms, mobile apps, AI tools and messaging automation.',
  email: 'us@support.akiliunde.com',
  phone: '+255 696 683 636',
  whatsapp: 'https://wa.me/255696683636',
  location: 'Dar es Salaam, Tanzania',
  timezone: 'EAT, UTC+3',
  responseTime: 'We reply within one business day.',
}

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

// status: 'published' shows on the site, 'draft' is kept here but hidden.
// GitHub, LinkedIn and X point to the sites' home pages, not to an
// Akiliunde profile: add the real profile URLs and set them to published.
export const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61594500832000', status: 'published' },
  { label: 'Instagram', href: 'https://www.instagram.com/bravetechteam/', status: 'published' },
  { label: 'GitHub', href: 'https://github.com', status: 'draft' },
  { label: 'LinkedIn', href: 'https://linkedin.com', status: 'draft' },
  { label: 'X', href: 'https://x.com', status: 'draft' },
]

export const published = (items) => items.filter((item) => item.status === 'published')
