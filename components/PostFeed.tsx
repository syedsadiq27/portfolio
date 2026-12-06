"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { PostMeta, Topic } from "@/lib/posts";

type Props = {
  posts: PostMeta[];
  topics: Topic[];
  dates: Record<string, string>; // slug -> date label
};

export default function PostFeed({ posts, topics, dates }: Props) {
  const [topic, setTopic] = useState("all");
  const labels = Object.fromEntries(topics.map((t) => [t.key, t.label]));

  // Keep the chosen topic in the URL (#ai, #science, …) so filters are linkable.
  useEffect(() => {
    const fromHash = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      setTopic(topics.some((t) => t.key === h) ? h : "all");
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [topics]);

  function choose(t: string) {
    setTopic(t);
    history.replaceState(null, "", t === "all" ? location.pathname : `#${t}`);
  }

  const shown = topic === "all" ? posts : posts.filter((p) => p.topic === topic);
  const tabs = [{ key: "all", label: "All" }, ...topics];

  return (
    <>
      <nav className="topic-filters" aria-label="Filter by topic">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            className={t.key === topic ? "active" : undefined}
            aria-pressed={t.key === topic}
            onClick={() => choose(t.key)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <ul className="post-list">
        {shown.map((p) => (
          <li key={p.slug}>
            <h2>
              <Link className="post-link" href={`/blogs/${p.slug}`}>
                {p.title}
              </Link>
            </h2>
            <span className="post-meta">
              {labels[p.topic]}
              {p.draft && <span className="draft-badge">Draft</span>}
              {dates[p.slug] && <> · {dates[p.slug]}</>}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
