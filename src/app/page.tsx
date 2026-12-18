import { playground as experimentContent, projects as projectContent } from "#site/content";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Playground } from "@/components/sections/Playground";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { SkillsBento } from "@/components/sections/SkillsBento";
import { Timeline } from "@/components/sections/Timeline";
import type { Project } from "@/lib/projects";

export default function Home() {
  // strip the compiled MDX body before handing data to client components
  const projects: Project[] = projectContent.map((p) => ({
    slug: p.slug,
    title: p.title,
    role: p.role,
    year: p.year,
    category: p.category,
    featured: p.featured,
    summary: p.summary,
    accentColor: p.accentColor,
  }));

  return (
    <main id="main" className="relative z-10">
      <Hero />
      <ProjectShowcase projects={projects} />
      <Playground experiments={experimentContent} />
      <About />
      <SkillsBento />
      <Timeline />
      <Contact />
    </main>
  );
}
