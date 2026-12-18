import { FrostedCard } from "@/components/ui/FrostedCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const badges = [
  "Dual degree: PICT + IIT Madras",
  "FinTech-minded",
  "Reads research papers",
  "5 languages, German in progress",
];

export function About() {
  return (
    <Section id="about" labelledBy="about-title" className="grid items-center gap-12 xl:grid-cols-12">
      <Reveal className="mx-auto w-full max-w-sm xl:col-span-5 xl:max-w-none">
        <FrostedCard interactive={false} className="grid aspect-[4/5] place-items-center rounded-3xl">
          <p className="text-sm text-muted">Portrait placeholder</p>
        </FrostedCard>
      </Reveal>

      <Reveal delay={0.1} className="xl:col-span-7">
        <h2 id="about-title">The mind behind the work</h2>
        <div className="mt-6 max-w-[65ch] space-y-4">
          <p className="text-xl">
            I’m a second-year student on a dual degree: BTech in Artificial Intelligence and Data Science at SCTR’s Pune
            Institute of Technology, and BS in Data Science Applications at IIT Madras.
          </p>
          <p>
            I’m most curious where finance meets technology. I like understanding companies and the information hidden
            behind the numbers, and I build depth by reading research papers.
          </p>
          <p>
            I coordinate the Mumbai region for Kaziranga-IIT Madras. Away from the screen I play badminton, sketch and
            doodle, read, and explore Indian cultures and food. I speak English, Marathi, Hindi and Kannada, and I’m
            learning German.
          </p>
        </div>
        <ul className="mt-8 flex flex-wrap gap-3">
          {badges.map((b) => (
            <li key={b} className="pill font-medium">
              {b}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
