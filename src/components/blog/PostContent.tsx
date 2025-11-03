"use client";

interface PostContentProps {
  content: string;
}

export function PostContent({ content }: PostContentProps) {
  return (
    <div
      className="prose prose-lg max-w-none 
        prose-headings:font-bold prose-headings:text-gray-900
        prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
        prose-p:text-gray-700 prose-p:leading-relaxed
        prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
        prose-pre:bg-gray-900 prose-pre:text-gray-100
        prose-code:text-pink-600 prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
        prose-img:rounded-lg prose-img:shadow-md
        prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50 prose-blockquote:p-4 prose-blockquote:italic
        prose-ul:list-disc prose-ol:list-decimal
        prose-li:marker:text-blue-500
        prose-table:border-collapse prose-table:border prose-table:border-gray-300
        prose-th:border prose-th:border-gray-300 prose-th:bg-gray-100 prose-th:p-2
        prose-td:border prose-td:border-gray-300 prose-td:p-2"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
