import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Work experience, projects, and technical skills of Pratham Sapkota — Backend Software Developer.',
}

const experience = [
  {
    role: 'Associate Backend Developer',
    company: 'Outside Studio',
    location: 'Lalitpur, Nepal',
    period: 'Nov 2024 — Present',
    highlights: [
      'Implemented CQRS architecture to decouple read/write paths on production NestJS services, improving performance and maintainability.',
      'Built and maintained GCP infrastructure using Terraform — zero-touch CI/CD across all backend services.',
      'Designed and optimized PostgreSQL schemas with Prisma and TypeORM for high-throughput API workloads.',
      'Shipped RESTful APIs consumed by mobile and web clients across multiple product verticals.',
      'Performed root-cause analysis on production incidents and delivered timely, targeted fixes.',
    ],
  },
  {
    role: 'Backend Developer Intern',
    company: 'Xcellab',
    location: 'Satdobato, Nepal',
    period: 'Aug 2023 — Nov 2023',
    highlights: [
      'Shipped new features and resolved production bugs on travel-oriented backend services.',
      'Built a promo code and discount engine for the booking flow.',
      'Gained hands-on experience with blockchain fundamentals: crypto wallets, network transactions, and on-chain data flows.',
    ],
  },
]

const projects = [
  {
    name: 'Wild Thumb',
    tag: 'Production Mobile App',
    description:
      'Backend powering a garden management app on iOS and Android. NestJS + PostgreSQL + TypeORM. Supabase Auth (PKCE flow) for security, GCP Cloud Tasks for background job processing, a custom message bus for distributed execution, Expo Push Notifications for real-time care alerts, and SendGrid webhook automation for transactional email.',
    link: 'https://play.google.com/store/apps/details?id=org.pollinatorsandprairies.wildthumb',
    linkLabel: 'PLAY STORE ↗',
  },
  {
    name: 'LeeZoo CMS',
    tag: 'Platform',
    description:
      "Scalable CMS backend on Next.js API Routes + Prisma + Supabase. Manual database migrations for precise schema control. Nested comment threading implemented using PostgreSQL's ltree extension — one indexed query replaces recursive CTEs.",
    link: null,
    linkLabel: null,
  },
  {
    name: 'QA Analytics Dashboard',
    tag: 'Internal Tool',
    description:
      'Real-time analytics dashboard visualizing QA metrics across multiple projects. Integrates OpenAI and Gemini via Vercel AI SDK for generative insights. Redis (Upstash) caching layer, interactive charts, TypeScript throughout with Zod validation at all boundaries.',
    link: 'https://github.com/happywhendrunk/qa-dashboard',
    linkLabel: 'GITHUB ↗',
  },
]

const skillGroups = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript (ES6+)'],
  },
  {
    label: 'Backend',
    items: ['NestJS', 'Node.js', 'Express.js'],
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'MySQL'],
  },
  {
    label: 'ORM / Data',
    items: ['Prisma', 'TypeORM'],
  },
  {
    label: 'Cloud & Infra',
    items: ['GCP', 'Cloud Tasks', 'Docker', 'Terraform'],
  },
  {
    label: 'Auth & Security',
    items: ['Supabase Auth (PKCE)', 'JWT', 'Secure API Design'],
  },
  {
    label: 'Messaging & Cache',
    items: ['Redis', 'Upstash'],
  },
  {
    label: 'DevOps',
    items: ['CI/CD', 'Git', 'Linux', 'Swagger / OpenAPI'],
  },
  {
    label: 'Frontend',
    items: ['Next.js', 'React', 'Tailwind CSS'],
  },
]

export default function Work() {
  return (
    <div className="space-y-20">
      {/* Experience */}
      <section>
        <h1 className="font-ndot text-xs tracking-widest mb-8 pb-4 border-b border-paper opacity-60">
          EXPERIENCE
        </h1>
        <div className="space-y-12">
          {experience.map((job) => (
            <div key={job.company} className="border-l-2 border-paper pl-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <div>
                  <h2 className="font-ndot text-sm tracking-wide">
                    {job.role}
                  </h2>
                  <p className="text-xs opacity-50 mt-0.5 font-mono">
                    {job.company} — {job.location}
                  </p>
                </div>
                <span className="text-xs font-mono opacity-50 whitespace-nowrap">
                  {job.period}
                </span>
              </div>
              <ul className="space-y-2 mt-4">
                {job.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="text-sm leading-relaxed flex gap-3"
                  >
                    <span className="opacity-30 shrink-0">—</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section>
        <h1 className="font-ndot text-xs tracking-widest mb-8 pb-4 border-b border-paper opacity-60">
          PROJECTS
        </h1>
        <div className="space-y-[-1px]">
          {projects.map((project) => (
            <div
              key={project.name}
              className="border border-paper p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <h2 className="font-ndot text-sm tracking-wide">
                  {project.name}
                </h2>
                <span className="text-xs opacity-40 font-mono">
                  {project.tag}
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-4 opacity-80">
                {project.description}
              </p>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-ndot text-xs tracking-widest px-3 py-1.5 border border-paper hover:bg-paper hover:text-ink inline-block"
                >
                  {project.linkLabel}
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <h1 className="font-ndot text-xs tracking-widest mb-8 pb-4 border-b border-paper opacity-60">
          SKILLS
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[-1px]">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="border border-paper p-4 -mt-px -mr-px"
            >
              <p className="font-ndot text-xs tracking-widest opacity-50 mb-2">
                {group.label.toUpperCase()}
              </p>
              <p className="text-sm font-mono">
                {group.items.join(' / ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section>
        <h1 className="font-ndot text-xs tracking-widest mb-8 pb-4 border-b border-paper opacity-60">
          EDUCATION
        </h1>
        <div className="border-l-2 border-paper pl-6">
          <h2 className="font-ndot text-sm tracking-wide">
            BSc. Computer Science &amp; Information Technology
          </h2>
          <p className="text-xs opacity-50 mt-1 font-mono">
            Patan Multiple Campus — Lalitpur, Nepal
          </p>
          <span className="text-xs font-mono opacity-50">
            Oct 2019 — Apr 2025
          </span>
        </div>
      </section>
    </div>
  )
}
