// Edit everything here — names, numbers, links, copy — without touching the components.

export const profile = {
  name: 'Your Name',
  role: 'Full-Stack Developer & Coding Educator',
  location: 'Algeria',
  photo: '/profile.png',
  tagline:
    "I build software — SaaS platforms, dashboards, mobile apps — and I teach people how to do it too.",
  email: 'you@example.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/yourhandle' },
    { label: 'Instagram', href: 'https://instagram.com/yourhandle' },
    { label: 'Facebook', href: 'https://facebook.com/yourhandle' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/yourhandle' },
  ],
}

export const whatIDo = [
  {
    title: 'Web Applications',
    desc: 'End-to-end web apps — from marketing sites to complex, data-heavy products — built to ship and to last.',
  },
  {
    title: 'SaaS Platforms',
    desc: 'Multi-tenant products with real auth, roles & permissions, billing-ready architecture, and dashboards that update from live data.',
  },
  {
    title: 'Dashboards & Analytics',
    desc: 'Dynamic dashboards that turn raw, messy data (CSV imports, databases, APIs) into charts and reports people actually use.',
  },
  {
    title: 'Mobile Apps',
    desc: 'Cross-platform mobile experiences that share logic with the web product instead of duplicating it.',
  },
  {
    title: 'Teaching & Content',
    desc: 'I break software concepts down for a growing audience — programming languages, freelancing, career skills — in plain, direct language.',
  },
]

// The "skyline" — each bar is a technology, height is rough day-to-day proficiency.
// Grouped so the skyline reads left→right as: languages → frontend → backend → data/infra.
export const skyline = [
  { name: 'JavaScript', h: 92, group: 'lang' },
  { name: 'TypeScript', h: 90, group: 'lang' },
  { name: 'PHP', h: 82, group: 'lang' },
  { name: 'Python', h: 70, group: 'lang' },
  { name: 'HTML/CSS', h: 88, group: 'lang' },
  { name: 'React', h: 94, group: 'frontend' },
  { name: 'Next.js', h: 84, group: 'frontend' },
  { name: 'Tailwind', h: 90, group: 'frontend' },
  { name: 'React Native', h: 68, group: 'frontend' },
  { name: 'Laravel', h: 86, group: 'backend' },
  { name: 'Inertia.js', h: 80, group: 'backend' },
  { name: 'Node.js', h: 82, group: 'backend' },
  { name: 'Prisma', h: 74, group: 'backend' },
  { name: 'PostgreSQL', h: 78, group: 'data' },
  { name: 'MySQL', h: 76, group: 'data' },
  { name: 'Git & GitHub', h: 90, group: 'data' },
  { name: 'Vercel', h: 80, group: 'data' },
  { name: 'Docker', h: 60, group: 'data' },
]

export const contentStats = [
  { value: '6.2k+', label: 'Instagram followers' },
  { value: '7k+', label: 'Facebook followers' },
  { value: '5k–80k', label: 'views per video' },
  { value: 'Darija', label: 'taught in, for accessibility' },
]

export const contentTopics = [
  'Frontend vs. backend — how to actually choose',
  'Top programming languages to learn this year',
  'The 5 skills that get you hired',
  'Best platforms for freelancing (and how to land your first client)',
  'Windows vs. Linux for developers',
]

export const projects = [
  {
    name: 'Multi-Tenant Lead Analytics SaaS',
    tag: 'SaaS · Dashboards',
    desc: 'A platform where companies upload lead data and get dynamic dashboards generated automatically — no hardcoded schema. Company workspaces, role-based permissions (Owner → Viewer), campaigns, contracts, clients, and agencies as full modules, built on Laravel, Inertia, React, TypeScript and PostgreSQL.',
    tech: ['Laravel', 'Inertia.js', 'React', 'TypeScript', 'PostgreSQL'],
    href: '#',
  },
  {
    name: 'Coding in Darija',
    tag: 'Content · Education',
    desc: 'A programming education account that grew past 6k followers by explaining real developer topics — languages, tools, freelancing, career skills — in Algerian Darija, in short, direct videos.',
    tech: ['Instagram', 'Facebook', 'Reels'],
    href: '#',
  },
]

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Teaching', href: '#teaching' },
  { label: 'Contact', href: '#contact' },
]
