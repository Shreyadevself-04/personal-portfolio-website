import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "#site/content";
import { MDXContent } from "@/components/mdx/MDXContent";
import { FrostedCard } from "@/components/ui/FrostedCard";

type Params = { slug: string };
type TocItem = { title: string; url: string; items: TocItem[] };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: `${project.title} | Shreya Maindargikar`, description: project.summary } : {};
}

function TocList({ items }: { items: TocItem[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.url}>
          <a href={item.url} className="text-sm text-muted transition-colors hover:text-link">
            {item.title}
          </a>
          {item.items.length > 0 && (
            <div className="mt-2 pl-3">
              <TocList items={item.items} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main id="main" className="relative z-10 mx-auto max-w-[80rem] px-5 py-16 md:px-16 md:py-24">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-link"
      >
        <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
        All work
      </Link>

      <div className="mt-10 grid gap-16 xl:grid-cols-[minmax(0,45rem)_14rem] xl:justify-center">
        <article>
          <header>
            <h1>{project.title}</h1>
            <p className="mt-4 text-xl text-muted">{project.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {[project.category, project.role, project.year].map((t) => (
                <li key={t} className="pill">
                  {t}
                </li>
              ))}
            </ul>
          </header>
          <div className="prose-case mt-12">
            <MDXContent code={project.body} />
          </div>
        </article>

        <aside className="hidden xl:block">
          {project.toc.length > 0 && (
            <nav aria-label="On this page" className="sticky top-28">
              <p className="mb-4 text-xs font-medium tracking-[0.08em] text-muted uppercase">On this page</p>
              <TocList items={project.toc} />
            </nav>
          )}
        </aside>
      </div>

      {next !== project && (
        <Link href={`/work/${next.slug}`} className="group mx-auto mt-24 block max-w-[45rem] rounded-2xl">
          <FrostedCard>
            <div
              aria-hidden="true"
              className="mb-4 h-1 rounded-full bg-[linear-gradient(90deg,var(--color-cobalt),var(--color-lavender),var(--color-vermilion))]"
            />
            <p className="text-sm text-muted">Next project</p>
            <div className="mt-1 flex items-center justify-between gap-4">
              <h3>{next.title}</h3>
              <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </div>
          </FrostedCard>
        </Link>
      )}
    </main>
  );
}
