import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pratham Sapkota — Backend Software Developer",
  description:
    "Backend Software Developer building scalable systems with Node.js, NestJS, TypeScript, and PostgreSQL. Based in Kathmandu, Nepal.",
};

const stack = [
  "Node.js",
  "NestJS",
  "TypeScript",
  "PostgreSQL",
  "GCP",
  "Docker",
  "Terraform",
  "Redis",
  "Prisma",
  "TypeORM",
  "Next.js",
  "Supabase",
];

export default function Home() {
  return (
    <div className="space-y-20">
      {/* Hero */}
      <section>
        <h1 className="font-ndot text-paper leading-none tracking-tight mb-6">
          PRATHAM
          <br />
          SAPKOTA.
        </h1>
        <div className="border-t border-paper pt-6">
          <p className="font-ndot text-xs tracking-widest mb-8 opacity-60">
            BACKEND SOFTWARE DEVELOPER — KATHMANDU, NEPAL
          </p>
          <p className="max-w-xl leading-relaxed text-base">
            I design and ship scalable backend systems that survive production.
            2+ years of commercial experience with Node.js, NestJS, and
            TypeScript — focused on architecture that performs, databases that
            scale, and infrastructure that doesn&apos;t page you at 3am.
          </p>
        </div>
      </section>

      {/* Contact links */}
      <section>
        <div className="flex flex-wrap">
          <a
            href="https://github.com/happywhendrunk"
            target="_blank"
            rel="noopener noreferrer"
            className="font-ndot text-xs tracking-widest px-4 py-2 border border-paper text-paper hover:bg-paper hover:text-ink -mr-px"
          >
            GITHUB ↗
          </a>
          <a
            href="https://www.linkedin.com/in/pratham-sapkota-77673038a/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-ndot text-xs tracking-widest px-4 py-2 border border-paper text-paper hover:bg-paper hover:text-ink -mr-px"
          >
            LINKEDIN ↗
          </a>
          <a
            href="mailto:freelancepratham42@gmail.com"
            className="font-ndot text-xs tracking-widest px-4 py-2 border border-paper text-paper hover:bg-paper hover:text-ink"
          >
            EMAIL ↗
          </a>
        </div>
      </section>

      {/* Stack */}
      <section>
        <h2 className="font-ndot text-xs tracking-widest mb-5 opacity-60">
          CURRENT STACK
        </h2>
        <div className="flex flex-wrap">
          {stack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono px-3 py-1.5 border border-paper -mr-px -mb-px"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Now */}
      <section className="border-t border-paper pt-8">
        <h2 className="font-ndot text-xs tracking-widest mb-4 opacity-60">
          NOW
        </h2>
        <p className="text-sm leading-relaxed max-w-xl">
          Currently an Associate Backend Developer at{" "}
          <span className="font-bold">Outside Studio</span>, building
          production-grade services with NestJS, CQRS, and GCP infrastructure.
        </p>
      </section>
    </div>
  );
}
