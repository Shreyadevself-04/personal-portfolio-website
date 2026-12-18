import { MDXContent } from "@/components/mdx/MDXContent";
import { ExperimentTile } from "@/components/ui/ExperimentTile";
import { Section } from "@/components/ui/Section";
import type { Experiment } from "@/lib/projects";

export function Playground({ experiments }: { experiments: Experiment[] }) {
  const tiles = () =>
    experiments.map((e) => (
      <ExperimentTile key={e.slug} title={e.title} summary={e.summary} accentColor={e.accentColor}>
        <MDXContent code={e.body} />
      </ExperimentTile>
    ));

  return (
    <Section id="playground" labelledBy="playground-title">
      <h2 id="playground-title">In my head</h2>
      <p className="mt-3 max-w-[50ch] text-muted">Experiments and side quests.</p>
      {/* md+: auto-scrolling marquee that pauses on hover/focus; mobile: swipeable scroll-snap track */}
      <div className="marquee mt-10">
        <div className="marquee-track">
          <div className="flex gap-4 py-3 pr-4">{tiles()}</div>
          <div className="marquee-dup gap-4 py-3 pr-4" inert aria-hidden="true">
            {tiles()}
          </div>
        </div>
      </div>
    </Section>
  );
}
