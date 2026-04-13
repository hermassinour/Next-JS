import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 86400;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata(): Promise<Metadata> {
  return {};
}

export default function BlogPostPage() {
  notFound();
}
