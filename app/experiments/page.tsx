import CollectionList from "@/components/CollectionList";
import { getCollectionItems } from "@/lib/collections";

export const metadata = {
  title: "Experiments",
  description: "Hypotheses I have investigated through implementation, testing, or research.",
};

export default function Experiments() {
  const items = getCollectionItems("experiments");

  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">Experiments</h1>
        <p className="post-meta">
          Hypotheses investigated through implementation, testing, or research.
        </p>
      </header>
      <div className="post-content">
        <p>
          Not every interesting question needs to become a product. These are investigations
          I&apos;ve explored through prototypes, tests, and research to understand how systems
          behave under real constraints.
        </p>
        <CollectionList
          items={items}
          basePath="/experiments"
          emptyText="Experiments and research notes — coming soon."
        />
      </div>
    </article>
  );
}
