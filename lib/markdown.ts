import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";

export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function extractText(node: HastNode): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(extractText).join("");
}

function slugifyHeading(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "section"
  );
}

function rehypeHeadings() {
  return (tree: HastNode, file: { data: Record<string, unknown> }) => {
    const toc: TocItem[] = [];
    const counts = new Map<string, number>();

    const visit = (node: HastNode) => {
      if (node.type === "element" && (node.tagName === "h2" || node.tagName === "h3")) {
        const text = extractText(node).trim();
        if (text) {
          const base = slugifyHeading(text);
          const count = counts.get(base) ?? 0;
          counts.set(base, count + 1);
          const id = count === 0 ? base : `${base}-${count + 1}`;
          node.properties = { ...node.properties, id };
          toc.push({ id, text, level: node.tagName === "h2" ? 2 : 3 });
        }
      }
      if (node.children) {
        for (const child of node.children) visit(child);
      }
    };

    visit(tree);
    file.data.toc = toc;
  };
}

const markdownProcessor = remark()
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeHeadings)
  .use(rehypeShiki, {
    theme: "github-dark",
    defaultLanguage: "text",
    fallbackLanguage: "text",
    addLanguageClass: true,
  })
  .use(rehypeStringify);

export async function renderMarkdown(content: string): Promise<{ html: string; toc: TocItem[] }> {
  const processed = await markdownProcessor.process(content);
  return {
    html: processed.toString(),
    toc: (processed.data.toc as TocItem[] | undefined) ?? [],
  };
}
