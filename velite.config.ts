import rehypeSlug from "rehype-slug";
import { defineCollection, defineConfig, s } from "velite";
import { categories } from "./src/lib/projects";

const projects = defineCollection({
  name: "Project",
  pattern: "projects/*.mdx",
  schema: s.object({
    title: s.string().max(99),
    slug: s.slug("work"),
    role: s.string(),
    year: s.string(),
    category: s.enum(categories),
    featured: s.boolean().default(false),
    accentColor: s.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a 6-digit hex colour"),
    summary: s.string().max(200),
    toc: s.toc(),
    body: s.mdx(),
  }),
});

const playground = defineCollection({
  name: "Experiment",
  pattern: "playground/*.mdx",
  schema: s.object({
    title: s.string().max(99),
    slug: s.slug("playground"),
    summary: s.string().max(200),
    accentColor: s.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a 6-digit hex colour"),
    body: s.mdx(),
  }),
});

export default defineConfig({
  root: "content",
  output: { data: ".velite", assets: "public/static", base: "/static/", name: "[name]-[hash:6].[ext]", clean: true },
  collections: { projects, playground },
  mdx: { rehypePlugins: [rehypeSlug] },
});
