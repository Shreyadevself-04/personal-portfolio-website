export const site = {
  name: "Shreya Maindargikar",
  monogram: "SM",
  // PLACEHOLDERS: replace with real contact details
  email: "hello@example.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
  ],
  nav: [
    { label: "Work", id: "work" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Playground", id: "playground" },
  ],
} as const;

/** In-page anchor on the home route, root-relative anchor elsewhere (e.g. case studies). */
export const sectionHref = (pathname: string, id: string) => (pathname === "/" ? `#${id}` : `/#${id}`);
