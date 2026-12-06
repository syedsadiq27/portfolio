export const LIFECYCLE_STATUSES = {
  projects: ["Concept", "Development", "Live", "Archived"],
  experiments: ["Proposed", "Running", "Concluded"],
  books: ["Wishlist", "Reading", "Completed"],
  "idea-graveyard": ["Explored", "Paused", "Abandoned", "Revived"],
  blogs: ["Draft", "Published"],
  "bucket-list": ["Pending", "Completed"],
} as const;

export type RelatedMap = {
  blogs?: string[];
  projects?: string[];
  experiments?: string[];
  books?: string[];
  ideas?: string[];
};

export type ResolvedRelatedLink = {
  section: string;
  title: string;
  href: string;
};

export function parseTags(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((t) => String(t).trim()).filter(Boolean);
}

export function parseRelated(raw: unknown): RelatedMap {
  if (!raw || typeof raw !== "object") return {};
  const obj = raw as Record<string, unknown>;
  const list = (val: unknown): string[] | undefined => {
    if (!Array.isArray(val)) return undefined;
    const cleaned = val.map((v) => String(v).trim()).filter(Boolean);
    return cleaned.length > 0 ? cleaned : undefined;
  };
  return {
    blogs: list(obj.blogs),
    projects: list(obj.projects),
    experiments: list(obj.experiments),
    books: list(obj.books),
    ideas: list(obj.ideas ?? obj["idea-graveyard"]),
  };
}

export function normalizeStatus(raw: unknown): string | null {
  if (raw === null || raw === undefined) return null;
  const s = String(raw).trim();
  if (!s) return null;
  return s[0].toUpperCase() + s.slice(1);
}

export function asDateString(raw: unknown): string | null {
  if (raw === null || raw === undefined) return null;
  if (raw instanceof Date) return raw.toISOString().slice(0, 10);
  const s = String(raw).trim();
  return s || null;
}
