import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import {
  asDateString,
  normalizeStatus,
  parseRelated,
  parseTags,
  type RelatedMap,
  type ResolvedRelatedLink,
} from "./content-schema";
import { renderMarkdown, type TocItem } from "./markdown";
import { getAllPosts } from "./posts";
import { site } from "./site";

const contentDir = path.join(process.cwd(), "content");

export type CollectionMeta = {
  slug: string;
  title: string;
  summary: string;
  status: string | null;
  date: string | null;
  created: string | null;
  updated: string | null;
  draft: boolean;
  order: number;
  tags: string[];
  related: RelatedMap;
  hasBody: boolean;
};

export type CollectionEntry = CollectionMeta & {
  html: string;
  toc: TocItem[];
};

function titleFromSlug(slug: string): string {
  return slug
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

function readCollection(folder: string): (CollectionMeta & { file: string })[] {
  const dir = path.join(contentDir, folder);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && f !== "README.md")
    .map((f) => {
      const file = path.join(dir, f);
      const { data, content } = matter(fs.readFileSync(file, "utf8"));
      const slug = f.replace(/\.md$/, "");
      const published = asDateString(data.published ?? data.date);
      const created = asDateString(data.created);
      const updated = asDateString(data.updated);
      return {
        file,
        slug,
        title: data.title ? String(data.title) : titleFromSlug(slug),
        summary: String(data.summary ?? data.question ?? ""),
        status: normalizeStatus(data.status),
        date: published ?? updated ?? created,
        created,
        updated,
        draft: Boolean(data.draft),
        order: Number(data.order ?? 9999),
        tags: parseTags(data.tags),
        related: parseRelated(data.related),
        hasBody: content.trim().length > 0,
      };
    });
}

export function getCollectionItems(folder: string): CollectionMeta[] {
  return readCollection(folder)
    .filter((item) => site.showDrafts || !item.draft)
    .sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      if (a.date && b.date) return b.date.localeCompare(a.date);
      if (a.date !== b.date) return a.date ? -1 : 1;
      return a.title.localeCompare(b.title);
    })
    .map(({ file: _file, ...meta }) => meta);
}

export async function getCollectionEntry(folder: string, slug: string): Promise<CollectionEntry> {
  const item = readCollection(folder).find((entry) => entry.slug === slug);
  if (!item || (!site.showDrafts && item.draft)) notFound();
  const { content } = matter(fs.readFileSync(item.file, "utf8"));
  const { html, toc } = await renderMarkdown(content);
  const { file: _file, ...meta } = item;
  return { ...meta, html, toc };
}

export function resolveRelatedLinks(related?: RelatedMap): ResolvedRelatedLink[] {
  if (!related) return [];
  const links: ResolvedRelatedLink[] = [];

  if (related.blogs?.length) {
    const bySlug = new Map(getAllPosts().map((p) => [p.slug, p]));
    for (const slug of related.blogs) {
      const match = bySlug.get(slug);
      if (match) links.push({ section: "Blog", title: match.title, href: `/blogs/${match.slug}` });
    }
  }

  if (related.projects?.length) {
    const bySlug = new Map(getCollectionItems("projects").map((p) => [p.slug, p]));
    for (const slug of related.projects) {
      const match = bySlug.get(slug);
      if (match) {
        links.push({ section: "Project", title: match.title, href: `/projects#${match.slug}` });
      }
    }
  }

  if (related.experiments?.length) {
    const bySlug = new Map(getCollectionItems("experiments").map((e) => [e.slug, e]));
    for (const slug of related.experiments) {
      const match = bySlug.get(slug);
      if (match) {
        links.push({
          section: "Experiment",
          title: match.title,
          href: `/experiments/${match.slug}`,
        });
      }
    }
  }

  if (related.books?.length) {
    const bySlug = new Map(getCollectionItems("books").map((b) => [b.slug, b]));
    for (const slug of related.books) {
      const match = bySlug.get(slug);
      if (match) links.push({ section: "Book", title: match.title, href: `/books/${match.slug}` });
    }
  }

  if (related.ideas?.length) {
    const bySlug = new Map(getCollectionItems("idea-graveyard").map((i) => [i.slug, i]));
    for (const slug of related.ideas) {
      const match = bySlug.get(slug);
      if (match) {
        links.push({
          section: "Idea Graveyard",
          title: match.title,
          href: `/idea-graveyard/${match.slug}`,
        });
      }
    }
  }

  return links;
}

export type BucketItem = {
  done: boolean;
  text: string;
};

export function getBucketList(): BucketItem[] {
  const file = path.join(contentDir, "bucket-list.md");
  if (!fs.existsSync(file)) return [];
  const { content } = matter(fs.readFileSync(file, "utf8"));
  const items: BucketItem[] = [];
  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^\s*[-*]\s+\[([ xX✓])\]\s+(.+)$/);
    if (match) {
      items.push({
        done: match[1] !== " ",
        text: match[2].trim(),
      });
    }
  }
  return items;
}
