import Link from "next/link";
import { resolveRelatedLinks } from "@/lib/collections";
import type { RelatedMap } from "@/lib/content-schema";

type Props = {
  related?: RelatedMap;
  tags?: string[];
};

export default function RelatedContent({ related, tags }: Props) {
  const links = resolveRelatedLinks(related);
  const hasTags = Boolean(tags && tags.length > 0);
  if (links.length === 0 && !hasTags) return null;

  return (
    <footer className="content-footer">
      {hasTags && (
        <ul className="tag-list" aria-label="Tags">
          {tags!.map((tag) => (
            <li key={tag} className="tag-pill">
              {tag}
            </li>
          ))}
        </ul>
      )}
      {links.length > 0 && (
        <section className="related-section" aria-label="Related content">
          <h2>Related</h2>
          <ul className="related-list">
            {links.map((link) => (
              <li key={`${link.section}-${link.href}`}>
                <span className="related-section-label">{link.section}</span>
                <Link href={link.href}>{link.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </footer>
  );
}
