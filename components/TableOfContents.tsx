"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/posts";

type Props = {
  items: TocItem[];
};

export default function TableOfContents({ items }: Props) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  // Open by default on wide desktop viewports where the sidebar sits in the margin;
  // stay collapsed by default on narrower screens where it renders inline.
  useEffect(() => {
    if (window.matchMedia("(min-width: 1260px)").matches) {
      setOpen(true);
    }
  }, []);

  // Track the active section while scrolling.
  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (headings.length === 0) return;

    const updateActive = () => {
      const offset = 100;
      let current = headings[0].id;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= offset) {
          current = heading.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [items]);

  if (items.length < 2) return null;

  return (
    <aside className={`toc-sidebar${open ? " is-open" : ""}`} aria-label="Table of contents">
      <button
        type="button"
        className="toc-toggle"
        aria-expanded={open}
        aria-controls="post-toc-list"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="toc-toggle-label">Contents</span>
        <svg
          className="toc-chevron"
          viewBox="0 0 16 16"
          width="12"
          height="12"
          aria-hidden="true"
        >
          <path
            d="M4 6l4 4 4-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <nav id="post-toc-list" className="toc-nav">
          <ol className="toc-list">
            {items.map((item) => (
              <li
                key={item.id}
                className={`toc-item toc-level-${item.level}${activeId === item.id ? " is-active" : ""}`}
              >
                <a
                  href={`#${item.id}`}
                  aria-current={activeId === item.id ? "location" : undefined}
                  onClick={() => {
                    setActiveId(item.id);
                    if (!window.matchMedia("(min-width: 1260px)").matches) {
                      setOpen(false);
                    }
                  }}
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </aside>
  );
}
