import Link from "next/link";
import { formatDate } from "@/lib/posts";
import type { CollectionMeta } from "@/lib/collections";

type Props = {
  items: CollectionMeta[];
  basePath: string;
  emptyText: string;
};

export default function CollectionList({ items, basePath, emptyText }: Props) {
  if (items.length === 0) {
    return <p>{emptyText}</p>;
  }

  return (
    <ul className="collection-list">
      {items.map((item) => (
        <li key={item.slug} className="collection-item">
          <h2>
            {item.hasBody ? (
              <Link href={`${basePath}/${item.slug}`}>{item.title}</Link>
            ) : (
              item.title
            )}
          </h2>
          {(item.status || item.date || item.draft) && (
            <p className="post-meta">
              {item.status && <span>{item.status}</span>}
              {item.draft && <span className="draft-badge">Draft</span>}
              {item.date && (
                <>
                  {(item.status || item.draft) && " · "}
                  {formatDate(item.date)}
                </>
              )}
            </p>
          )}
          {item.summary && <p>{item.summary}</p>}
        </li>
      ))}
    </ul>
  );
}
