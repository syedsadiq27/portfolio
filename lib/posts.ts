import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import { asDateString, normalizeStatus, parseRelated, parseTags, type RelatedMap } from "./content-schema";
import { renderMarkdown, type TocItem } from "./markdown";
import { site } from "./site";

export type { TocItem };

/**
 * Blog posts live in topic folders: content/blogs/<topic>/<slug>.md
 * Each folder becomes a filter on the Blogs page. Add a folder to add a topic.
 * Folder names are kebab-case; the label is title-cased, and words of 1–2 letters
 * are uppercased (ai → AI, beyond-tech → Beyond Tech).
 */
const postsDir = path.join(process.cwd(), "content", "blogs");

export type Topic = { key: string; label: string };

export type PostMeta = {
  slug: string;
  title: string;
  summary: string;
  topic: string; // folder name
  date: string | null; // published date (null for unpublished drafts)
  noted: string | null; // created/noted date for drafts
  created: string | null;
  updated: string | null;
  status: string | null;
  draft: boolean;
  order: number; // sort position among drafts
  tags: string[];
  related: RelatedMap;
};

export function topicLabel(folder: string) {
  return folder
    .split("-")
    .map((w) => (w.length <= 2 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(" ");
}

function topicFolders() {
  if (!fs.existsSync(postsDir)) return [];
  return fs
    .readdirSync(postsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("."))
    .map((d) => d.name)
    .sort();
}

function readAll(): (PostMeta & { file: string })[] {
  const posts = topicFolders().flatMap((topic) =>
    fs
      .readdirSync(path.join(postsDir, topic))
      .filter((f) => f.endsWith(".md"))
      .map((f) => {
        const file = path.join(postsDir, topic, f);
        const { data } = matter(fs.readFileSync(file, "utf8"));
        const published = asDateString(data.published ?? data.date);
        const created = asDateString(data.created ?? data.noted);
        const updated = asDateString(data.updated);
        const draft = Boolean(data.draft);
        return {
          file,
          slug: f.replace(/\.md$/, ""),
          title: String(data.title),
          summary: String(data.summary ?? ""),
          topic,
          date: published,
          noted: created,
          created,
          updated,
          status: normalizeStatus(data.status) ?? (draft ? "Draft" : "Published"),
          draft,
          order: Number(data.order ?? 9999),
          tags: parseTags(data.tags),
          related: parseRelated(data.related),
        };
      })
  );
  // URLs are /blogs/<slug>, so a file name must be unique across all folders.
  const seen = new Map<string, string>();
  for (const p of posts) {
    if (seen.has(p.slug)) throw new Error(`Duplicate post name "${p.slug}" in ${seen.get(p.slug)} and ${p.topic}`);
    seen.set(p.slug, p.topic);
  }
  return posts;
}

/** Topics that have at least one visible post, in folder-name order. */
export function getTopics(): Topic[] {
  const used = new Set(getAllPosts().map((p) => p.topic));
  return topicFolders()
    .filter((t) => used.has(t))
    .map((key) => ({ key, label: topicLabel(key) }));
}

/** Published posts newest first, then drafts in backlog order. */
export function getAllPosts(): PostMeta[] {
  return readAll()
    .filter((p) => site.showDrafts || !p.draft)
    .sort((a, b) => {
      if (a.draft !== b.draft) return a.draft ? 1 : -1;
      if (!a.draft) return (b.date ?? "").localeCompare(a.date ?? "");
      return a.order - b.order;
    })
    .map(({ file: _file, ...meta }) => meta);
}

export async function getPost(slug: string) {
  const post = readAll().find((p) => p.slug === slug);
  if (!post || (!site.showDrafts && post.draft)) notFound();
  const { content } = matter(fs.readFileSync(post.file, "utf8"));
  const { html, toc } = await renderMarkdown(content);
  const { file: _file, ...meta } = post;
  return { ...meta, html, toc };
}

export function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
