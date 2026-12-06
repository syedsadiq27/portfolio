import type { Metadata } from "next";
import CollectionEntryView from "@/components/CollectionEntry";
import CollectionList from "@/components/CollectionList";
import { getCollectionEntry, getCollectionItems } from "@/lib/collections";

const FOLDER = "books";
type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: undefined },
    ...getCollectionItems(FOLDER).map((item) => ({ slug: [item.slug] })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!slug?.[0]) {
    return { title: "Books", description: "My reading list, reviews, and insights." };
  }
  const entry = await getCollectionEntry(FOLDER, slug[0]);
  return { title: entry.title, description: entry.summary };
}

export default async function BooksPage({ params }: Props) {
  const { slug } = await params;
  if (slug?.[0]) {
    const entry = await getCollectionEntry(FOLDER, slug[0]);
    return <CollectionEntryView entry={entry} sectionLabel="Books" sectionHref="/books" />;
  }

  const items = getCollectionItems(FOLDER);
  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">Books</h1>
        <p className="post-meta">My reading list, notes, and reflections.</p>
      </header>
      <div className="post-content">
        <CollectionList
          items={items}
          basePath="/books"
          emptyText="Reading notes, book reviews, and highlights will appear here as they are published."
        />
      </div>
    </article>
  );
}
