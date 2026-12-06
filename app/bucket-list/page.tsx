import { getBucketList } from "@/lib/collections";

export const metadata = {
  title: "100 Things in This Lifetime",
  description: "Things I have done and things I still want to experience.",
};

export default function BucketList() {
  const items = getBucketList();
  const completed = items.filter((item) => item.done).length;

  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">100 Things in This Lifetime</h1>
        <p className="post-meta">
          {completed} of {items.length} completed
        </p>
      </header>
      <div className="post-content">
        <ul className="bucket-list">
          {items.map((item) => (
            <li key={item.text} className={item.done ? "is-done" : undefined}>
              <span className="bucket-mark" aria-label={item.done ? "Completed" : "Not yet completed"}>
                {item.done ? "✓" : "✗"}
              </span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
