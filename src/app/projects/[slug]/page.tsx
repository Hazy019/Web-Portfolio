import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/projectsData";
import { SITE_URL } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) return {};

  const description = project.narrative.slice(0, 160);
  const canonicalUrl = `${SITE_URL}/projects/${project.id}`;

  return {
    title: `${project.title} — Case Study`,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "article",
      locale: "en_PH",
      title: `${project.title} | Kyrell Santillan (HAZY)`,
      description,
      url: canonicalUrl,
      images: [
        {
          url: project.imageSrc,
          alt: `${project.title} — ${project.type} preview`,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) notFound();

  const pageUrl = `${SITE_URL}/projects/${project.id}`;
  const otherProjects = PROJECTS.filter((p) => p.id !== project.id);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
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
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${pageUrl}#software`,
        name: project.title,
        description: project.narrative,
        url: pageUrl,
        ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
        programmingLanguage: project.stack,
        creator: { "@id": `${SITE_URL}/#person` },
        author: { "@id": `${SITE_URL}/#person` },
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

      <article className="max-w-4xl mx-auto space-y-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 text-xs font-mono"
        >
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <Link href="/" className="text-[var(--accent-primary)] hover:underline">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/projects"
              className="text-[var(--accent-primary)] hover:underline"
            >
              Projects
            </Link>
            <span>/</span>
            <span className="text-[var(--text-primary)]">{project.title}</span>
          </div>
          <span className="text-[var(--text-muted)]">
            [{project.num} // {project.type}]
          </span>
        </nav>

        <header className="space-y-4">
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {project.narrative}
          </p>
          <div className="flex flex-wrap gap-3 text-xs font-mono text-[var(--text-muted)]">
            <span>Role: {project.role}</span>
            <span>·</span>
            <span>Nature: {project.projectNature}</span>
            <span>·</span>
            <span>Timeline: {project.timeline}</span>
            <span>·</span>
            <span>Status: {project.status}</span>
          </div>
        </header>

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <Image
            src={project.imageSrc}
            alt={`${project.title} — ${project.type} interface preview`}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">Problem</h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            {project.problem}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">
            Architecture &amp; Solution
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            {project.solution}
          </p>
          {project.steps.length > 0 && (
            <ol className="list-decimal list-inside space-y-2 pt-2 text-[var(--text-secondary)] leading-relaxed">
              {project.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          )}
        </section>

        {project.specs.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold">
              Technical Specifications
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]"
                >
                  <dt className="text-xs font-mono uppercase text-[var(--text-muted)]">
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-medium text-[var(--text-primary)] mt-1">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">Engineering Notes</h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            {project.devnotes}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">Outcome</h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            {project.outcome}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold">Tech Stack</h2>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-card)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap gap-4 pt-6 border-t border-[var(--border-subtle)]">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] font-mono text-sm font-bold"
            >
              Live Demo ↗
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl border border-[var(--border-subtle)] font-mono text-sm"
            >
              GitHub Repository ↗
            </a>
          )}
          <Link
            href="/projects"
            className="px-5 py-2.5 rounded-xl border border-[var(--border-subtle)] font-mono text-sm"
          >
            All Projects
          </Link>
        </div>

        <aside
          aria-label="Other Case Studies"
          className="pt-8 border-t border-[var(--border-subtle)] space-y-4"
        >
          <h2 className="font-display text-xl font-bold">Other Case Studies</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {otherProjects.map((other) => (
              <li key={other.id}>
                <Link
                  href={`/projects/${other.id}`}
                  className="block p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)]/40 transition-colors"
                >
                  <div className="text-xs font-mono text-[var(--text-muted)]">
                    [{other.num}] {other.type}
                  </div>
                  <div className="font-display font-bold mt-1">{other.title}</div>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </article>
    </main>
  );
}
