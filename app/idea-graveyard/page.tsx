import CollectionList from "@/components/CollectionList";
import { getCollectionItems } from "@/lib/collections";

export const metadata = {
  title: "The Idea Graveyard",
  description: "Ideas that lived rent-free in my head — explored, considered, postponed, or abandoned.",
};

export default function IdeaGraveyard() {
  const items = getCollectionItems("idea-graveyard");

  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">The Idea Graveyard</h1>
        <p className="post-meta">Ideas that lived rent-free in my head.</p>
      </header>
      <div className="post-content">
        <p>
          Not every idea deserves a company. Some deserve a weekend of research, a spreadsheet,
          a prototype, or simply a conversation.
        </p>
        <p>
          Some of these might come back to life someday. Others are here to remind me why having
          an idea and building a business are entirely different things.
        </p>
        <CollectionList
          items={items}
          basePath="/idea-graveyard"
          emptyText="No ideas buried here yet."
        />
        <p className="project-closing">
          Concepts explored. Actual lifecycle statuses are yet to be assigned.
        </p>
      </div>
    </article>
  );
}
