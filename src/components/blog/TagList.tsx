import Link from "next/link";
import { getAllTags } from "@/lib/markdown";

export function TagList() {
  const tags = getAllTags();

  if (tags.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-4">タグ一覧</h2>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Link key={tag} href={`/blog/tag/${encodeURIComponent(tag)}`}>
            <span className="px-3 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer">
              #{tag}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
