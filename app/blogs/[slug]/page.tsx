import type { Metadata } from "next";
import MermaidHydrator from "@/components/MermaidHydrator";
import RelatedContent from "@/components/RelatedContent";
import TableOfContents from "@/components/TableOfContents";
import { formatDate, getAllPosts, getPost, topicLabel } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      url: `/blogs/${post.slug}`,
      publishedTime: post.date ?? undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
    },
  };
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">{post.title}</h1>
        <p className="post-meta">
          {topicLabel(post.topic)}
          {post.draft ? (
            <>
              <span className="draft-badge">Draft</span>
              {post.noted && <> · noted {formatDate(post.noted)}</>}
            </>
          ) : (
            post.date && <> · {formatDate(post.date)}</>
          )}
        </p>
      </header>
      <TableOfContents items={post.toc} />
      <div className="post-content" dangerouslySetInnerHTML={{ __html: post.html }} />
      <RelatedContent related={post.related} tags={post.tags} />
      {post.html.includes("language-mermaid") && <MermaidHydrator />}
    </article>
  );
}
