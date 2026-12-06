import type { Metadata } from "next";
import CollectionEntryView from "@/components/CollectionEntry";
import CollectionList from "@/components/CollectionList";
import { getCollectionEntry, getCollectionItems } from "@/lib/collections";

const FOLDER = "beyond-tech/photography";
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
    return { title: "Photography", description: "Moments, light, and places captured through a lens." };
  }
  const entry = await getCollectionEntry(FOLDER, slug[0]);
  return { title: entry.title, description: entry.summary };
}

export default async function PhotographyPage({ params }: Props) {
  const { slug } = await params;
  if (slug?.[0]) {
    const entry = await getCollectionEntry(FOLDER, slug[0]);
    return (
      <CollectionEntryView
        entry={entry}
        sectionLabel="Photography"
        sectionHref="/beyond-tech/photography"
      />
    );
  }

  const items = getCollectionItems(FOLDER);
  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">Photography</h1>
        <p className="post-meta">Beyond Tech</p>
      </header>
      <div className="post-content">
        <CollectionList
          items={items}
          basePath="/beyond-tech/photography"
          emptyText="Selected photographs and visual stories will appear here as they are published."
        />
      </div>
    </article>
  );
}
