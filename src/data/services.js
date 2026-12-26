// Services and the filter groups the configurator shows.
// `groups` decides which filter chips a service appears under.
// `deliverables` are what a client typically receives.

export const serviceGroups = [
  { id: 'all', label: 'Everything' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'ai', label: 'AI' },
  { id: 'cloud', label: 'Cloud and DevOps' },
  { id: 'bots', label: 'Bots and automation' },
]

export const services = [
  {
    id: 'web-platforms',
    title: 'Web platforms',
    groups: ['web'],
    description: 'Fast, accessible web applications, from public sites to internal tools and marketplaces.',
    deliverables: ['Responsive web app', 'Admin dashboard', 'Payments and accounts', 'Analytics setup'],
    example: 'fursanest',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile apps',
    groups: ['mobile'],
    description: 'Android and iOS apps built cross-platform, including apps that work offline.',
    deliverables: ['Android and iOS builds', 'Store listings and release', 'Offline storage', 'Ads or in-app purchases'],
    example: 'lost-in-the-maze',
  },
  {
    id: 'product-design',
    title: 'Product design',
    groups: ['web', 'mobile'],
    description: 'Research and interface design that turns a complicated workflow into screens people can use.',
    deliverables: ['User flows', 'Clickable prototype', 'Design system', 'Usability testing'],
    example: null,
  },
  {
    id: 'ai-models',
    title: 'AI models and training',
    groups: ['ai'],
    description: 'Custom models trained on your data and deployed where they need to run, from a browser to a phone.',
    deliverables: ['Data collection tools', 'Trained and evaluated model', 'On-device or API deployment', 'Retraining workflow'],
    example: 'scribesign-ai',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud and DevOps',
    groups: ['cloud'],
    description: 'Hosting, deployment pipelines and monitoring so the product stays fast and up as it grows.',
    deliverables: ['Cloud setup', 'CI/CD pipeline', 'Monitoring and alerts', 'Backups and recovery plan'],
    example: null,
  },
  {
    id: 'automation-bots',
    title: 'Automation and chatbots',
    groups: ['bots', 'ai'],
    description: 'WhatsApp and Telegram bots and workflow automation that answer customers and take orders around the clock.',
    deliverables: ['WhatsApp or Telegram bot', 'Order and payment flows', 'Staff hand-over inbox', 'Automated reports'],
    example: null,
  },
]
