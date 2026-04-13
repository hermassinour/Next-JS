import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import type { Locale } from "@/data/portfolio";

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  takeaway: string;
  readingLevel: string;
  isFlagship: boolean;
  publishedAt: string;
  rawPublishedAt: string;
  lastUpdatedAt: string | null;
  rawLastUpdatedAt: string | null;
  locale: Locale;
  readingTime: string;
  relatedSlugs: string[];
};

export type BlogPost = BlogPostMeta & {
  contentHtml: string;
  toc: Array<{ id: string; text: string; level: 2 | 3 }>;
};

const blogRoot = path.join(process.cwd(), "content", "blog");

function getPostDirectory(locale: Locale) {
  return path.join(blogRoot, locale);
}

function slugifyHeading(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

function buildTableOfContents(markdown: string) {
  return markdown
    .split("\n")
    .filter((line) => line.startsWith("## ") || line.startsWith("### "))
    .map((line) => {
      const level = line.startsWith("### ") ? 3 : 2;
      const text = line.replace(/^###?\s/, "").trim();
      return {
        id: slugifyHeading(text),
        text,
        level: level as 2 | 3,
      };
    });
}

function normalizeFrontmatterDate(value: unknown) {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  return String(value).slice(0, 10);
}

function formatBlogDate(locale: Locale, value: string) {
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

async function renderMarkdown(markdown: string) {
  const processed = await remark()
    .use(remarkGfm)
    .use(remarkRehype, { clobberPrefix: "" })
    .use(rehypeSlug)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(markdown);

  return processed.toString();
}

export async function getBlogPostSlugs(locale: Locale) {
  const entries = await fs.readdir(getPostDirectory(locale));
  return entries.filter((entry) => entry.endsWith(".md")).map((entry) => entry.replace(/\.md$/, ""));
}

export async function getBlogPosts(locale: Locale): Promise<BlogPostMeta[]> {
  const slugs = await getBlogPostSlugs(locale);

  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const filePath = path.join(getPostDirectory(locale), `${slug}.md`);
      const source = await fs.readFile(filePath, "utf8");
      const { data, content } = matter(source);
      const normalizedDate = normalizeFrontmatterDate(data.publishedAt);
      const normalizedLastUpdated = data.lastUpdated ? normalizeFrontmatterDate(data.lastUpdated) : null;

      return {
        slug,
        title: String(data.title),
        description: String(data.description),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        takeaway: String(data.takeaway ?? data.description ?? ""),
        readingLevel: String(data.readingLevel ?? "Advanced"),
        isFlagship: Boolean(data.featured),
        publishedAt: formatBlogDate(locale, normalizedDate),
        rawPublishedAt: normalizedDate,
        lastUpdatedAt: normalizedLastUpdated ? formatBlogDate(locale, normalizedLastUpdated) : null,
        rawLastUpdatedAt: normalizedLastUpdated,
        locale,
        readingTime: readingTime(content).text,
        relatedSlugs: Array.isArray(data.related) ? data.related.map(String) : [],
      };
    }),
  );

  return posts.sort((a, b) => new Date(b.rawPublishedAt).getTime() - new Date(a.rawPublishedAt).getTime());
}

export async function getBlogPost(locale: Locale, slug: string): Promise<BlogPost | null> {
  try {
    const filePath = path.join(getPostDirectory(locale), `${slug}.md`);
    const source = await fs.readFile(filePath, "utf8");
    const { data, content } = matter(source);
    const normalizedDate = normalizeFrontmatterDate(data.publishedAt);
    const normalizedLastUpdated = data.lastUpdated ? normalizeFrontmatterDate(data.lastUpdated) : null;

    return {
      slug,
      title: String(data.title),
      description: String(data.description),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      takeaway: String(data.takeaway ?? data.description ?? ""),
      readingLevel: String(data.readingLevel ?? "Advanced"),
      isFlagship: Boolean(data.featured),
      publishedAt: formatBlogDate(locale, normalizedDate),
      rawPublishedAt: normalizedDate,
      lastUpdatedAt: normalizedLastUpdated ? formatBlogDate(locale, normalizedLastUpdated) : null,
      rawLastUpdatedAt: normalizedLastUpdated,
      locale,
      readingTime: readingTime(content).text,
      relatedSlugs: Array.isArray(data.related) ? data.related.map(String) : [],
      contentHtml: await renderMarkdown(content),
      toc: buildTableOfContents(content),
    };
  } catch {
    return null;
  }
}
