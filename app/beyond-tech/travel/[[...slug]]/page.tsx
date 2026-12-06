import type { Metadata } from "next";
import CollectionEntryView from "@/components/CollectionEntry";
import CollectionList from "@/components/CollectionList";
import { getCollectionEntry, getCollectionItems } from "@/lib/collections";

const FOLDER = "beyond-tech/travel";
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
    return { title: "Travel", description: "Places visited, solo trips, and notes from the road." };
  }
  const entry = await getCollectionEntry(FOLDER, slug[0]);
  return { title: entry.title, description: entry.summary };
}

export default async function TravelPage({ params }: Props) {
  const { slug } = await params;
  if (slug?.[0]) {
    const entry = await getCollectionEntry(FOLDER, slug[0]);
    return (
      <CollectionEntryView
        entry={entry}
        sectionLabel="Travel"
        sectionHref="/beyond-tech/travel"
      />
    );
  }

  const items = getCollectionItems(FOLDER);
  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">Travel</h1>
        <p className="post-meta">Beyond Tech</p>
      </header>
      <div className="post-content">
        <CollectionList
          items={items}
          basePath="/beyond-tech/travel"
          emptyText="Travel notes, solo trips, and reflections from the road will appear here as they are published."
        />
      </div>
    </article>
  );
}
