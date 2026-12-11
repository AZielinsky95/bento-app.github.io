import { Marked } from "marked";

/**
 * Guides are markdown files in src/content/guides/<slug>.md with a small frontmatter block:
 *
 * ---
 * title: How to ...            (H1 and <title>; keep under ~60 characters)
 * description: ...             (meta description; ~150 characters)
 * published: 2026-12-11
 * updated: 2026-12-11
 * category: Guides | Tips & Tricks | What's New
 * related: other-slug, another-slug
 * ---
 *
 * Put <!-- cta --> on its own line where a mid-article download box should go, and
 * <!-- fig:<name> --> where an in-app illustration from components/app-ui/AppFigures.tsx should go.
 * Every guide is prerendered to /guides/<slug> and listed in the sitemap automatically.
 */
export const CATEGORIES = ["Guides", "Tips & Tricks", "What's New"] as const;
export type GuideCategory = (typeof CATEGORIES)[number];

export type Block = { type: "html"; html: string } | { type: "cta" } | { type: "fig"; name: string };

export type Guide = {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  category: GuideCategory;
  related: string[];
  /** Article body as HTML chunks, download boxes and illustrations, in order. */
  blocks: Block[];
  readingMinutes: number;
};

const files = import.meta.glob("./content/guides/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const marked = new Marked({
  gfm: true,
  renderer: {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      return `<h${depth} id="${slugify(text)}">${text}</h${depth}>\n`;
    },
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href) && !href.startsWith("https://www.bentoapp.io");
      const titleAttr = title ? ` title="${title}"` : "";
      const rel = external ? ` target="_blank" rel="noopener"` : "";
      return `<a href="${href}"${titleAttr}${rel}>${text}</a>`;
    },
    image({ href, title, text }) {
      const titleAttr = title ? ` title="${title}"` : "";
      return `<img src="${href}" alt="${text}"${titleAttr} loading="lazy" decoding="async" />`;
    },
  },
});

function parse(path: string, raw: string): Guide {
  const slug = path.split("/").pop()!.replace(/\.md$/, "");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Guide ${slug} has no frontmatter`);
  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  for (const key of ["title", "description", "published", "updated"]) {
    if (!meta[key]) throw new Error(`Guide ${slug} is missing "${key}"`);
  }
  const category = (meta.category ?? "Guides") as GuideCategory;
  if (!CATEGORIES.includes(category)) throw new Error(`Guide ${slug} has unknown category "${category}"`);
  const body = match[2];
  const words = body.split(/\s+/).filter(Boolean).length;
  const blocks: Block[] = [];
  body.split(/^<!-- (cta|fig:[a-z0-9-]+) -->$/m).forEach((part, i) => {
    if (i % 2 === 1) {
      blocks.push(part === "cta" ? { type: "cta" } : { type: "fig", name: part.slice(4) });
    } else if (part.trim()) {
      blocks.push({ type: "html", html: marked.parse(part) as string });
    }
  });
  return {
    slug,
    title: meta.title,
    description: meta.description,
    published: meta.published,
    updated: meta.updated,
    category,
    related: (meta.related ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    blocks,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
}

/** All guides, newest first. */
export const guides: Guide[] = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title));

export const guideBySlug = (slug: string | undefined) => guides.find((g) => g.slug === slug);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Formats 2026-12-11 as "December 11, 2026" without Intl, so server and browser output match. */
export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};
