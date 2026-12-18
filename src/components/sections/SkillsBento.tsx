import { FrostedCard } from "@/components/ui/FrostedCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

const groups = [
  { title: "Languages and core", skills: ["C++", "Python", "SQL", "DSA", "DBMS"] },
  {
    title: "Data and ML",
    span: true,
    skills: ["Linear Algebra", "Statistics", "Machine Learning (intermediate)", "EDA", "Python data science libraries"],
  },
  { title: "Web", skills: ["HTML", "CSS", "Flask", "JavaScript (basics)"] },
  { title: "Working style", skills: ["Teamwork", "Time management", "Community outreach", "Research"] },
  { title: "Spoken languages", skills: ["English", "Marathi", "Hindi", "Kannada", "German (learning)"] },
];

export function SkillsBento() {
  return (
    <Section id="skills" labelledBy="skills-title">
      <h2 id="skills-title">Skills</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {groups.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 0.1} className={cn(g.span && "md:col-span-2")}>
            <FrostedCard className="h-full rounded-[1.25rem]">
              <h3 className="font-serif text-3xl font-normal">{g.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li key={s} className="pill skill-pill">
                    {s}
                  </li>
                ))}
              </ul>
            </FrostedCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
