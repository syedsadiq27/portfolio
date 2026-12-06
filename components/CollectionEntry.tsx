import Link from "next/link";
import MermaidHydrator from "@/components/MermaidHydrator";
import RelatedContent from "@/components/RelatedContent";
import TableOfContents from "@/components/TableOfContents";
import { formatDate } from "@/lib/posts";
import type { CollectionEntry } from "@/lib/collections";

type Props = {
  entry: CollectionEntry;
  sectionLabel: string;
  sectionHref: string;
};

export default function CollectionEntryView({ entry, sectionLabel, sectionHref }: Props) {
  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">{entry.title}</h1>
        <p className="post-meta">
          <Link href={sectionHref}>{sectionLabel}</Link>
          {entry.status && <> · {entry.status}</>}
          {entry.draft && <span className="draft-badge">Draft</span>}
          {entry.date && <> · {formatDate(entry.date)}</>}
        </p>
      </header>
      <TableOfContents items={entry.toc} />
      <div className="post-content">
        {entry.summary && <p className="page-intro">{entry.summary}</p>}
        {entry.html && <div dangerouslySetInnerHTML={{ __html: entry.html }} />}
      </div>
      <RelatedContent related={entry.related} tags={entry.tags} />
      {entry.html.includes("language-mermaid") && <MermaidHydrator />}
    </article>
  );
}
