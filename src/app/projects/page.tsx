import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PROJECTS } from "@/lib/projectsData";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects — Case Studies & Systems Architecture",
  description:
    "Explore 8 shipped software systems by Kyrell Santillan (HAZY / Hazy019): DTI Queue System, YouTube Shorts Automation, Pyra, IDEE-CLI, SentinelView, SpellGate, ClientEcho, and Polycon.",
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: `${SITE_URL}/projects`,
    title: "Projects | HAZY — Kyrell Santillan",
    description:
      "Technical case studies and production software systems built by Kyrell Santillan (Hazy019).",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Kyrell Santillan (HAZY) — Projects & Case Studies",
      },
    ],
  },
};

export default function ProjectsIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects#collection`,
        url: `${SITE_URL}/projects`,
        name: "Projects — Kyrell Santillan (HAZY)",
        description:
          "Portfolio index of shipped software engineering projects and case studies by Kyrell Santillan.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/projects#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/projects`,
          },
        ],
      },
    ],
  };

  const safeJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] px-6 py-20 sm:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd }}
      />

      <div className="max-w-6xl mx-auto space-y-12">
        <header className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
          <Link
            href="/"
            className="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] hover:underline inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Shipped Projects &amp; Case Studies
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
            Production systems, cloud automation pipelines, developer tooling, and full-stack web
            applications architected by Kyrell Santillan (Hazy019).
          </p>
        </header>

        <section
          aria-label="Project Directory"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden flex flex-col justify-between transition-colors hover:border-[var(--accent-primary)]/40"
            >
              <div>
                <Link
                  href={`/projects/${project.id}`}
                  className="block relative aspect-video w-full overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
                >
                  <Image
                    src={project.imageSrc}
                    alt={`${project.title} — ${project.type} interface preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    priority={idx < 2}
                  />
                </Link>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                    <span style={{ color: project.nativeAccent }}>
                      [ {project.num} ] {project.type}
                    </span>
                    <span>{project.timeline}</span>
                  </div>

                  <h2 className="font-display text-2xl font-bold">
                    <Link
                      href={`/projects/${project.id}`}
                      className="hover:text-[var(--accent-primary)] transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.narrative}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono border border-[var(--border-subtle)] text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-4 text-xs font-mono">
                <Link
                  href={`/projects/${project.id}`}
                  className="text-[var(--accent-primary)] font-bold hover:underline"
                >
                  Read Case Study →
                </Link>
                <div className="flex items-center gap-3 text-[var(--text-muted)]">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--text-primary)]"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--text-primary)]"
                    >
                      Live ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
