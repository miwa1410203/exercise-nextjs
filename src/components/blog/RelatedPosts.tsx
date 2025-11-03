import Link from "next/link";
import { formatDate } from "@/lib/posts";
import type { PostData } from "@/types";

interface RelatedPostsProps {
  posts: PostData[];
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 border-t pt-8">
      <h3 className="text-2xl font-bold mb-6">関連記事</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            {post.coverImage && (
              <Link href={`/blog/${post.slug}`}>
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-32 object-cover"
                />
              </Link>
            )}
            <div className="p-4">
              <div className="flex gap-1 mb-2">
                {post.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h4 className="font-semibold mb-2 hover:text-blue-600">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h4>
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                {post.excerpt}
              </p>
              <div className="text-xs text-gray-500">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
