import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { normalizeStatus } from "./content-schema";
import { site } from "./site";

const projectsDir = path.join(process.cwd(), "content", "projects");

export type ProjectItem = {
  slug: string;
  name: string;
  category: string;
  paragraphs: string[];
  areas?: string;
  order: number;
  draft: boolean;
  status?: {
    label: string;
    linkText?: string;
    href?: string;
  };
};

export type ProjectCategory = {
  id: string;
  title: string;
  intro?: string;
  items: ProjectItem[];
};

export const projectsIntro = [
  "I enjoy building things from scratch, exploring unfamiliar problems, and turning ideas into working systems. This page is a collection of my personal projects, professional engineering work, open-source tools, and ongoing experiments.",
  "Some are production applications, some are works in progress, and some are ideas I'm still exploring.",
];

const CATEGORY_ORDER: { id: string; title: string; intro?: string }[] = [
  { id: "personal-products", title: "Personal Products" },
  { id: "open-source-developer-tools", title: "Open Source & Developer Tools" },
  {
    id: "professional-engineering",
    title: "Professional Engineering",
    intro:
      "These are selected areas of engineering work from my professional career. Descriptions focus on engineering problems and approaches rather than proprietary implementations.",
  },
  { id: "websites-client-projects", title: "Websites & Client Projects" },
  {
    id: "research-explorations",
    title: "Research & Explorations",
    intro:
      "Not every interesting problem needs to become a product. These are some areas I'm exploring independently.",
  },
];

function labelFromCategoryId(id: string): string {
  return id
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

export function getProjectCategories(): ProjectCategory[] {
  if (!fs.existsSync(projectsDir)) return [];

  const items: ProjectItem[] = fs
    .readdirSync(projectsDir)
    .filter((f) => f.endsWith(".md") && f !== "README.md")
    .map((f) => {
      const file = path.join(projectsDir, f);
      const { data, content } = matter(fs.readFileSync(file, "utf8"));
      const slug = f.replace(/\.md$/, "");
      const paragraphs = content
        .trim()
        .split(/\r?\n\s*\r?\n/)
        .map((p) => p.trim())
        .filter(Boolean);
      const summary = data.summary ? String(data.summary).trim() : "";
      const bodyParagraphs = paragraphs.length > 0 ? paragraphs : summary ? [summary] : [];

      const status = normalizeStatus(data.status);
      const statusNote = data.statusNote ? String(data.statusNote).trim() : "";
      const statusLabel = statusNote || status;

      return {
        slug,
        name: data.title ? String(data.title) : labelFromCategoryId(slug),
        category: data.category ? String(data.category) : "personal-products",
        paragraphs: bodyParagraphs,
        areas: data.areas ? String(data.areas) : undefined,
        order: Number(data.order ?? 9999),
        draft: Boolean(data.draft),
        status: statusLabel
          ? {
              label: statusLabel,
              linkText: data.linkText ? String(data.linkText) : undefined,
              href: data.href ? String(data.href) : undefined,
            }
          : undefined,
      };
    })
    .filter((item) => site.showDrafts || !item.draft)
    .sort((a, b) => (a.order !== b.order ? a.order - b.order : a.name.localeCompare(b.name)));

  const grouped = new Map<string, ProjectItem[]>();
  for (const item of items) {
    const list = grouped.get(item.category) ?? [];
    list.push(item);
    grouped.set(item.category, list);
  }

  const result: ProjectCategory[] = [];
  const seen = new Set<string>();

  for (const meta of CATEGORY_ORDER) {
    const catItems = grouped.get(meta.id);
    if (catItems && catItems.length > 0) {
      result.push({ ...meta, items: catItems });
      seen.add(meta.id);
    }
  }

  for (const [id, catItems] of grouped) {
    if (!seen.has(id) && catItems.length > 0) {
      result.push({ id, title: labelFromCategoryId(id), items: catItems });
    }
  }

  return result;
}
