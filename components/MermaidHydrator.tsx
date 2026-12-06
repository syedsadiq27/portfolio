"use client";

import { useEffect } from "react";

export default function MermaidHydrator() {
  useEffect(() => {
    const codeBlocks = Array.from(
      document.querySelectorAll<HTMLElement>(".post-content pre > code.language-mermaid")
    );
    if (codeBlocks.length === 0) return;

    let cancelled = false;

    (async () => {
      const mermaid = (await import("mermaid")).default;
      if (cancelled) return;

      mermaid.initialize({
        startOnLoad: false,
        theme: "neutral",
        securityLevel: "strict",
        fontFamily: '"Lora", Georgia, serif',
      });

      for (let i = 0; i < codeBlocks.length; i++) {
        const code = codeBlocks[i];
        const pre = code.parentElement;
        if (cancelled || !pre || !pre.isConnected) continue;

        const source = code.textContent ?? "";
        const id = `mermaid-diagram-${i}-${Math.random().toString(36).slice(2, 8)}`;
        try {
          const { svg, bindFunctions } = await mermaid.render(id, source);
          if (cancelled || !pre.isConnected) continue;
          const container = document.createElement("div");
          container.className = "mermaid-diagram";
          container.innerHTML = svg;
          pre.replaceWith(container);
          bindFunctions?.(container);
        } catch {
          // Leave the original code block visible if rendering fails.
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
