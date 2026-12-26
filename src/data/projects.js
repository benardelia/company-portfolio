// Case studies.
//
// status: 'published' shows on the site, 'draft' is kept here but hidden.
// Only state what can be checked: a public link, a feature people can see,
// a number you can show. Put unconfirmed numbers in `metrics` with
// verified: false and they stay off the page.
//
// Fields:
//   slug, title, kind, summary         card text
//   accent                             cover colour
//   link                               public URL, or null
//   preview                            'iframe' (embed the live site on request) or null
//   problem, solution, impact          case-study breakdown (short paragraphs)
//   architecture: [{ part, detail }]   the pieces of the product and what each does
//   stack: [string]                    confirmed technologies only
//   metrics: [{ value, label, verified }]

export const projects = [
  {
    slug: 'fursanest',
    status: 'published',
    title: 'Fursanest',
    kind: 'Web platform',
    sector: 'Careers',
    summary:
      'An opportunities hub for East Africa: jobs, internships, tenders, scholarships, fellowships and training in one searchable place.',
    accent: '#F2B33D',
    link: 'https://fursanest.akiliunde.com/',
    preview: 'iframe',
    problem:
      'Openings across East Africa are scattered over employer sites, NGO portals, tender boards and social media. Job seekers spend more time finding listings than applying to them.',
    solution:
      'One hub that gathers jobs, internships, scholarships, fellowships, tenders and training across Tanzania, Kenya, Uganda, Rwanda, Burundi and South Sudan. Anyone can browse without an account, filter by country and type, and see what closes soon.',
    impact:
      'Live and in daily use, with thousands of open listings at any time. Advertisers can pay to feature their listings.',
    architecture: [
      { part: 'Listings catalogue', detail: 'Six opportunity types, filtered by country and type, with closing-soon and recently-posted views.' },
      { part: 'Search', detail: 'Free-text search across every listing, open to visitors without an account.' },
      { part: 'Job alerts', detail: 'Notifies people when new listings match what they follow.' },
      { part: 'Paid listings', detail: 'Pricing plans let employers and advertisers feature their openings.' },
    ],
    stack: ['Django', 'React', 'Vite'],
    metrics: [],
  },
  {
    slug: 'scribesign-ai',
    status: 'published',
    title: 'ScribeSign AI',
    kind: 'AI tool',
    sector: 'Accessibility',
    summary:
      'A real-time sign language translator: it reads signs from a camera and speaks them as English sentences, with tools to record data and train models.',
    accent: '#7FC8B4',
    link: 'https://scribesign.akiliunde.com/',
    preview: null, // the live app asks for the camera, so it is linked, not embedded
    problem:
      'Deaf signers and hearing people who do not sign often need an interpreter to talk. Most translation tools send video to a server, which is slow and raises privacy concerns.',
    solution:
      'ScribeSign tracks hand, body and face landmarks with MediaPipe Holistic directly in the browser, so no video leaves the device. A sequence model turns landmark sequences into sign glosses, and a sentence reconstructor turns the glosses into English that the app can read aloud.',
    impact:
      'A working dashboard for live translation, dataset recording and model training. Small models for phones and smart glasses run alongside a larger model for desktop use.',
    architecture: [
      { part: 'Landmark tracking', detail: 'MediaPipe Holistic runs in the browser and extracts hand, body and face landmarks frame by frame.' },
      { part: 'Dataset builder', detail: 'Records about one second of landmarks per sample after a countdown, labelled with the sign.' },
      { part: 'Model trainer', detail: 'Trains a sequence model per quality profile: LOW and HIGH for phones, EXPERIMENTAL for a powerful PC.' },
      { part: 'Live translator', detail: 'Keeps a buffer of stable predicted glosses and passes it to the sentence reconstructor.' },
      { part: 'Sentence reconstructor and speech', detail: 'Turns glosses into an English sentence, then speaks or copies it.' },
    ],
    stack: ['MediaPipe Holistic', 'LSTM', 'Computer vision', 'Text to speech'],
    metrics: [],
  },
  {
    slug: 'lost-in-the-maze',
    status: 'published',
    title: 'Lost in the Maze',
    kind: 'Mobile game',
    sector: 'Entertainment',
    summary:
      'A 3D maze adventure with 20 hand-built mazes across five worlds, from hedge gardens and castle towers to a haunted forest, a jungle temple and floating sky islands.',
    accent: '#E58A6B',
    link: '/lost-in-the-maze/',
    preview: null,
    problem:
      'We wanted a puzzle game that plays fully offline, works on modest phones and stays free without getting in the player’s way.',
    solution:
      'Twenty mazes in five worlds, each with three stars to earn: reach the exit, beat the target time and collect every coin. Coins buy outfits and power-ups in an in-game shop. Progress is saved on the device and the game plays offline.',
    impact:
      'Built in Unity for Android and iOS. Ads appear only between levels and never in the first ones. Players in the EU, UK and Switzerland can change their ad privacy choices at any time.',
    architecture: [
      { part: 'Levels and worlds', detail: '20 mazes across five themed worlds. Earning 8 of a world’s 12 stars unlocks the next.' },
      { part: 'Movement', detail: 'Running jumps across gaps, drifting stones and a respawn on the last solid ground.' },
      { part: 'Economy', detail: 'Coins from mazes buy outfits and starter power-ups. Optional reward videos give extra coins.' },
      { part: 'Offline save', detail: 'All progress stays on the device, with no account required.' },
      { part: 'Ads and consent', detail: 'Interstitials between levels only, plus a privacy-choices menu for regions that need consent.' },
    ],
    stack: ['Unity', 'C#', 'Android', 'iOS'],
    metrics: [],
  },
  {
    // TODO verify: the live site at this link only shows a "Nova Point"
    // loading screen. Confirm the name, what it does and the stack.
    slug: 'marketplace-os',
    status: 'published',
    title: 'Marketplace OS',
    kind: 'E-commerce platform',
    sector: 'Retail',
    summary: 'Multi-vendor marketplace infrastructure: vendor storefronts, orders and payments on one platform.',
    accent: '#9DB8E8',
    link: 'https://dukagro.akiliunde.com/',
    preview: null,
    problem: 'Independent sellers need an online shop without building and running one each.',
    solution: 'A shared marketplace where each vendor runs a storefront, while orders and payments go through one system.',
    impact: '',
    architecture: [
      { part: 'Vendor storefronts', detail: 'Each seller manages their own catalogue and orders.' },
      { part: 'Checkout and payments', detail: 'One checkout for buyers across vendors.' },
    ],
    stack: ['Django', 'React', 'Stripe'],
    metrics: [{ value: 'Thousands', label: 'daily transactions', verified: false }],
  },

  // Template placeholders from the original site: no live product or
  // public link. Kept as drafts so they never show as real work.
  {
    slug: 'nexora-finance',
    status: 'draft',
    title: 'Nexora Finance',
    kind: 'Web app',
    sector: 'Fintech',
    summary: 'A dashboard for SMEs to manage invoicing, payroll and cash flow in one place.',
    accent: '#B7D36B',
    link: null,
    preview: null,
    problem: '', solution: '', impact: '',
    architecture: [],
    stack: ['React', 'Node.js', 'PostgreSQL'],
    metrics: [],
  },
  {
    slug: 'harbor-logistics',
    status: 'draft',
    title: 'Harbor Logistics',
    kind: 'Mobile app',
    sector: 'Logistics',
    summary: 'Real-time fleet tracking and delivery management for a regional logistics company.',
    accent: '#6FA8C9',
    link: null,
    preview: null,
    problem: '', solution: '', impact: '',
    architecture: [],
    stack: ['React Native', 'Go', 'Maps API'],
    metrics: [],
  },
  {
    slug: 'clinix-health',
    status: 'draft',
    title: 'Clinix Health',
    kind: 'Web platform',
    sector: 'Healthcare',
    summary: 'Patient scheduling and records platform.',
    accent: '#D79FC0',
    link: null,
    preview: null,
    problem: '', solution: '', impact: '',
    architecture: [],
    stack: ['Next.js', 'PostgreSQL', 'AWS'],
    metrics: [{ value: '3', label: 'countries', verified: false }],
  },
]
