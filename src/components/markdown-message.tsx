"use client";

import React from "react";
import { CopyButton } from "@/components/copy-button";

interface MarkdownMessageProps {
  content: string;
}

type Block =
  | { type: "code"; lang: string; code: string }
  | { type: "heading"; level: 1 | 2 | 3 | 4; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; start: number; items: string[] }
  | { type: "blockquote"; lines: string[] }
  | { type: "hr" }
  | { type: "paragraph"; text: string };

function isSafeHref(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/")
  );
}

function renderInline(text: string, keyPrefix: string, depth = 0): React.ReactNode[] {
  if (depth > 4) return [text];

  const nodes: React.ReactNode[] = [];
  const pattern =
    /(`[^`\n]+`)|(\[([^\]]+)\]\(([^)\s]+)\))|(\*\*([^*]+)\*\*)|(__([^_]+)__)|(\*([^*\n]+)\*)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const key = `${keyPrefix}-${tokenIdx++}`;

    if (match[1]) {
      nodes.push(
        <code
          key={key}
          className="rounded bg-zinc-200/80 px-1 py-0.5 font-mono text-[0.85em] text-zinc-900 dark:bg-zinc-700/80 dark:text-zinc-100"
        >
          {match[1].slice(1, -1)}
        </code>
      );
    } else if (match[2]) {
      const label = match[3];
      const href = match[4];
      if (isSafeHref(href)) {
        const isExternal = href.startsWith("http");
        nodes.push(
          <a
            key={key}
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="font-medium text-primary underline underline-offset-2 hover:opacity-80"
          >
            {renderInline(label, key, depth + 1)}
          </a>
        );
      } else {
        nodes.push(match[0]);
      }
    } else if (match[5]) {
      nodes.push(
        <strong key={key} className="font-semibold">
          {renderInline(match[6], key, depth + 1)}
        </strong>
      );
    } else if (match[7]) {
      nodes.push(
        <strong key={key} className="font-semibold">
          {renderInline(match[8], key, depth + 1)}
        </strong>
      );
    } else if (match[9]) {
      nodes.push(
        <em key={key} className="italic">
          {renderInline(match[10], key, depth + 1)}
        </em>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function parseBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === "") {
      i++;
      continue;
    }

    // Fenced code block (also supports unclosed block while streaming)
    const fenceMatch = line.match(/^\s*```([a-zA-Z0-9_+-]*)\s*$/);
    if (fenceMatch) {
      const lang = fenceMatch[1] || "";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].match(/^\s*```\s*$/)) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ type: "code", lang, code: codeLines.join("\n") });
      continue;
    }

    // Horizontal rule
    if (/^\s*([-*_]){3,}\s*$/.test(line)) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    // Heading
    const headingMatch = line.match(/^(#{1,4})\s+(.+?)\s*$/);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3 | 4;
      blocks.push({ type: "heading", level, text: headingMatch[2] });
      i++;
      continue;
    }

    // Blockquote
    if (/^\s*>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      blocks.push({ type: "blockquote", lines: quoteLines });
      continue;
    }

    // Unordered list
    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*+]\s+/, ""));
        i++;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    // Ordered list
    const orderedMatch = line.match(/^\s*(\d+)\.\s+(.*)$/);
    if (orderedMatch) {
      const start = Number.parseInt(orderedMatch[1], 10) || 1;
      const items: string[] = [];
      while (i < lines.length) {
        const m = lines[i].match(/^\s*\d+\.\s+(.*)$/);
        if (!m) break;
        items.push(m[1]);
        i++;
      }
      blocks.push({ type: "ol", start, items });
      continue;
    }

    // Paragraph (preserve soft line breaks inside a paragraph block)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^\s*```/.test(lines[i]) &&
      !/^(#{1,4})\s+/.test(lines[i]) &&
      !/^\s*>\s?/.test(lines[i]) &&
      !/^\s*[-*+]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^\s*([-*_]){3,}\s*$/.test(lines[i])
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    blocks.push({ type: "paragraph", text: paraLines.join("\n") });
  }

  return blocks;
}

export function MarkdownMessage({ content }: MarkdownMessageProps) {
  const blocks = parseBlocks(content);

  return (
    <div className="space-y-2.5 text-sm leading-relaxed break-words">
      {blocks.map((block, idx) => {
        const key = `b-${idx}`;

        switch (block.type) {
          case "code":
            return (
              <div
                key={key}
                className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-950 text-zinc-100 dark:border-zinc-700"
              >
                <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-3 py-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-wide text-zinc-400">
                    {block.lang || "code"}
                  </span>
                  <CopyButton
                    text={block.code}
                    label="Copy"
                    className="text-zinc-300 hover:bg-zinc-800 hover:text-white dark:hover:bg-zinc-800"
                  />
                </div>
                <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed">
                  <code>{block.code}</code>
                </pre>
              </div>
            );

          case "heading": {
            const headingClasses: Record<1 | 2 | 3 | 4, string> = {
              1: "text-base font-bold pt-1",
              2: "text-[15px] font-semibold pt-1",
              3: "text-sm font-semibold pt-0.5",
              4: "text-sm font-medium pt-0.5",
            };
            const Tag = `h${block.level}` as "h1" | "h2" | "h3" | "h4";
            return (
              <Tag key={key} className={headingClasses[block.level]}>
                {renderInline(block.text, key)}
              </Tag>
            );
          }

          case "ul":
            return (
              <ul key={key} className="list-disc space-y-1 pl-5">
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-${itemIdx}`}>
                    {renderInline(item, `${key}-${itemIdx}`)}
                  </li>
                ))}
              </ul>
            );

          case "ol":
            return (
              <ol key={key} start={block.start} className="list-decimal space-y-1 pl-5">
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-${itemIdx}`}>
                    {renderInline(item, `${key}-${itemIdx}`)}
                  </li>
                ))}
              </ol>
            );

          case "blockquote":
            return (
              <blockquote
                key={key}
                className="border-l-2 border-primary/50 pl-3 italic text-muted-foreground whitespace-pre-wrap"
              >
                {renderInline(block.lines.join("\n"), key)}
              </blockquote>
            );

          case "hr":
            return <hr key={key} className="border-zinc-200 dark:border-zinc-700" />;

          case "paragraph":
            return (
              <p key={key} className="whitespace-pre-wrap">
                {renderInline(block.text, key)}
              </p>
            );
        }
      })}
    </div>
  );
}
