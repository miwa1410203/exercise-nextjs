/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "none",
            color: "#374151",
            a: {
              color: "#2563eb",
              textDecoration: "none",
              "&:hover": {
                textDecoration: "underline",
              },
            },
            "code::before": {
              content: '""',
            },
            "code::after": {
              content: '""',
            },
            code: {
              color: "#db2777",
              backgroundColor: "#f3f4f6",
              padding: "0.125rem 0.25rem",
              borderRadius: "0.25rem",
              fontSize: "0.875rem",
            },
            pre: {
              backgroundColor: "#1f2937",
              color: "#f9fafb",
              borderRadius: "0.5rem",
              padding: "1rem",
              overflow: "auto",
            },
            "pre code": {
              backgroundColor: "transparent",
              color: "inherit",
              padding: "0",
            },
            blockquote: {
              borderLeftWidth: "4px",
              borderLeftColor: "#3b82f6",
              backgroundColor: "#eff6ff",
              padding: "1rem",
              fontStyle: "italic",
            },
            h1: {
              fontSize: "2.25rem",
              fontWeight: "700",
              color: "#111827",
            },
            h2: {
              fontSize: "1.875rem",
              fontWeight: "600",
              color: "#111827",
            },
            h3: {
              fontSize: "1.5rem",
              fontWeight: "600",
              color: "#111827",
            },
            img: {
              borderRadius: "0.5rem",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            },
            "ul > li::marker": {
              color: "#3b82f6",
            },
            "ol > li::marker": {
              color: "#3b82f6",
            },
            table: {
              borderCollapse: "collapse",
              border: "1px solid #d1d5db",
            },
            th: {
              border: "1px solid #d1d5db",
              backgroundColor: "#f3f4f6",
              padding: "0.5rem",
            },
            td: {
              border: "1px solid #d1d5db",
              padding: "0.5rem",
            },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
