import { PostCard } from "@/components/blog/PostCard";
import { getAllTags, getPostsByTag } from "@/lib/markdown";
import Link from "next/link";

interface PageProps {
  params: {
    tag: string;
  };
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({
    tag: encodeURIComponent(tag),
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const decodedTag = decodeURIComponent(params.tag);

  return {
    title: `${decodedTag} の記事一覧`,
    description: `${decodedTag} タグの付いた記事一覧です。`,
  };
}

export default async function TagPage({ params }: PageProps) {
  const decodedTag = decodeURIComponent(params.tag);
  const posts = await getPostsByTag(decodedTag);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link
            href="/blog"
            className="text-blue-600 hover:underline mb-4 inline-block"
          >
            ← ブログ一覧に戻る
          </Link>
          <h1 className="text-4xl font-bold mb-4">#{decodedTag}</h1>
          <p className="text-gray-600">
            {posts.length} 件の記事が見つかりました
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="text-gray-600">このタグの記事はまだありません。</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
