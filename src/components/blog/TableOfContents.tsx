"use client";

import { useEffect, useState } from "react";
import { extractHeadings } from "@/lib/posts";

interface TableOfContentsProps {
  content: string;
}

export function TableOfContents({ content }: TableOfContentsProps) {
  const [headings, setHeadings] = useState<
    Array<{ id: string; text: string; level: number }>
  >([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const extractedHeadings = extractHeadings(content);
    setHeadings(extractedHeadings);

    // 見出しにIDを追加
    const headingElements = document.querySelectorAll("h1, h2, h3, h4, h5, h6");
    headingElements.forEach((element, index) => {
      if (!element.id && extractedHeadings[index]) {
        element.id = extractedHeadings[index].id;
      }
    });

    // スクロール時のアクティブな見出しを検出
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-100px 0px -80% 0px" }
    );

    headingElements.forEach((element) => {
      if (element.id) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [content]);

  if (headings.length === 0) {
    return null;
  }

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-8 bg-white border rounded-lg p-4 shadow-sm">
      <h4 className="font-semibold text-gray-900 mb-3">目次</h4>
      <nav>
        <ul className="space-y-2">
          {headings.map((heading) => (
            <li key={heading.id}>
              <button
                onClick={() => scrollToHeading(heading.id)}
                className={`text-left w-full text-sm hover:text-blue-600 transition-colors ${
                  activeId === heading.id
                    ? "text-blue-600 font-medium"
                    : "text-gray-600"
                }`}
                style={{
                  paddingLeft: `${(heading.level - 1) * 12}px`,
                }}
              >
                {heading.text}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
