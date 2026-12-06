import PostFeed from "@/components/PostFeed";
import { formatDate, getAllPosts, getTopics } from "@/lib/posts";

export const metadata = { title: "Blogs" };

export default function Blogs() {
  const posts = getAllPosts();
  // Published posts show their publish date; drafts show when the idea was noted.
  const dates = Object.fromEntries(
    posts.flatMap((p) => {
      const d = p.draft ? p.noted : p.date;
      return d ? [[p.slug, p.draft ? `noted ${formatDate(d)}` : formatDate(d)]] : [];
    })
  );
  return (
    <div className="home">
      <h1 className="page-heading">Blogs</h1>
      <p className="page-intro">
        Things I&apos;ve learned, questions I&apos;m exploring, and ideas worth documenting.
      </p>
      <PostFeed posts={posts} topics={getTopics()} dates={dates} />
      <p className="rss">
        <a href="/feed.xml">RSS</a>
      </p>
    </div>
  );
}
