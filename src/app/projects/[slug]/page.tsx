import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/projectsData";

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

  return {
    title: `${project.title} — Case Study`,
    description,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: `${project.title} | Kyrell Santillan (HAZY)`,
      description,
      url: `https://hazy.cosedevs.com/projects/${project.id}`,
      images: [{ url: project.imageSrc, alt: project.title }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] px-6 py-20 sm:py-28">
      <article className="max-w-4xl mx-auto space-y-10">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
          <Link
            href="/#projects"
            className="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] hover:underline"
          >
            ← Back to Portfolio
          </Link>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            [{project.num} // {project.type}]
          </span>
        </div>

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
            <span>Timeline: {project.timeline}</span>
            <span>·</span>
            <span>Status: {project.status}</span>
          </div>
        </header>

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <Image
            src={project.imageSrc}
            alt={`${project.title} — ${project.type} preview`}
            fill
            className="object-cover"
            priority
          />
        </div>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">Problem</h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">{project.problem}</p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">Architecture &amp; Solution</h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">{project.solution}</p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">Outcome</h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">{project.outcome}</p>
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

        <footer className="flex flex-wrap gap-4 pt-6 border-t border-[var(--border-subtle)]">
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
        </footer>
      </article>
    </main>
  );
}
