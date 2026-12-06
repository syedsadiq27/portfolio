import type { Metadata } from "next";
import CollectionEntryView from "@/components/CollectionEntry";
import { getCollectionEntry, getCollectionItems } from "@/lib/collections";

const FOLDER = "idea-graveyard";
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getCollectionItems(FOLDER).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getCollectionEntry(FOLDER, slug);
  return { title: entry.title, description: entry.summary };
}

export default async function IdeaGraveyardDetail({ params }: Props) {
  const { slug } = await params;
  const entry = await getCollectionEntry(FOLDER, slug);
  return (
    <CollectionEntryView
      entry={entry}
      sectionLabel="The Idea Graveyard"
      sectionHref="/idea-graveyard"
    />
  );
}
