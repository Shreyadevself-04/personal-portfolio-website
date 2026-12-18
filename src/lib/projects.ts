export const categories = ["AI & ML", "Data", "FinTech", "Web"] as const;
export type Category = (typeof categories)[number];

export type Experiment = { slug: string; title: string; summary: string; accentColor: string; body: string };

/** Card-level fields; the compiled MDX body stays on the server. */
export type Project = {
  slug: string;
  title: string;
  role: string;
  year: string;
  category: Category;
  featured: boolean;
  summary: string;
  accentColor: string;
};
