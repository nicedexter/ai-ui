"use client"

import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

export function MarkdownMessage({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        table: ({ children }) => (
          <table className="my-1 w-full border-collapse text-[11px]">{children}</table>
        ),
        th: ({ children }) => (
          <th className="border border-zinc-300 bg-zinc-50 px-2 py-0.5 text-left font-semibold dark:border-zinc-600 dark:bg-zinc-700">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="border border-zinc-300 px-2 py-0.5 dark:border-zinc-600">{children}</td>
        ),
        p: ({ children }) => <p className="my-1">{children}</p>,
        strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
        ul: ({ children }) => <ul className="my-1 ml-3 list-disc">{children}</ul>,
        ol: ({ children }) => <ol className="my-1 ml-3 list-decimal">{children}</ol>,
        li: ({ children }) => <li className="my-0.5">{children}</li>,
        code: ({ children }) => (
          <code className="rounded bg-zinc-200 px-1 py-0.5 text-[10px] dark:bg-zinc-700">{children}</code>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  )
}
