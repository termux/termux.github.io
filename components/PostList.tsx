import Link from "next/link";
import { formatDate, postHref, type Post } from "@/lib/content";

export default function PostList({ posts }: { posts: Post[] }) {
  if (!posts.length) return <p className="muted">No posts yet.</p>;
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={postHref(p)}>
          <div className="when">
            <time dateTime={p.date}><strong>Created:</strong> {formatDate(p.date)}</time>
            {p.lastModified && <time dateTime={p.lastModified}><strong>Last Modified:</strong> {formatDate(p.lastModified)}</time>}
            {p.author && <span><strong>Author:</strong> {p.author}</span>}
          </div>
          <div>
            <Link href={postHref(p)}>{p.title}</Link>
            <p>{p.excerpt}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
