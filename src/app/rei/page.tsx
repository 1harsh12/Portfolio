import type { Metadata } from "next";
import { ReiChat } from "@/components/rei-chat";

export const metadata: Metadata = {
  title: "Ask REI — Portfolio Assistant",
  description: "AI assistant window for this portfolio.",
};

export default async function ReiPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.q) ? params.q[0] : params.q;
  const initialQuestion = typeof raw === "string" && raw.trim() ? raw.trim() : undefined;

  return <ReiChat initialQuestion={initialQuestion} />;
}
