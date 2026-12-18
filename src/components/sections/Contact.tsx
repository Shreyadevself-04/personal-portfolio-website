import { ContactForm } from "@/components/sections/ContactForm";
import { CopyEmailPill } from "@/components/ui/CopyEmailPill";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title">
      <Reveal>
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-10 -z-10 bg-[linear-gradient(135deg,var(--color-cobalt),var(--color-lavender),var(--color-vermilion))] opacity-15 blur-3xl"
          />
          <div className="frosted rounded-3xl p-6 text-center md:p-16">
            <h2 id="contact-title">Ready to step outside the comfort zone?</h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <CopyEmailPill email={site.email} />
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  {s.label}
                </a>
              ))}
            </div>
            <ContactForm />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
