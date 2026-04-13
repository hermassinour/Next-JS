import { redirect } from "next/navigation";

const legacyProjectMap: Record<string, string> = {
  "medical-workflow-platform": "aktisea",
  "booking-workflow-system": "lokafy",
  "internal-automation-platform": "cyberme",
};

export default async function LegacyProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/en/projects/${legacyProjectMap[slug] ?? ""}`.replace(/\/$/, ""));
}
