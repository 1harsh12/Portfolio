import { showStatusToast } from "@/components/ui/status-toast";

// Set this URL once the standalone REI assistant project is deployed (e.g. "https://rei.yourdomain.com").
export const REI_URL: string = "";

export function isExternalReiUrl(): boolean {
  return /^https?:\/\//.test(REI_URL);
}

export function getReiUrl(question?: string): string {
  if (!REI_URL) return "#";
  if (!question) return REI_URL;
  const separator = REI_URL.includes("?") ? "&" : "?";
  return `${REI_URL}${separator}q=${encodeURIComponent(question)}`;
}

export function openRei(question?: string): void {
  if (!REI_URL) {
    showStatusToast(
      question
        ? "REI assistant is launching soon — your prompt is ready to plug in."
        : "REI assistant is launching soon as a separate app."
    );
    return;
  }
  const url = getReiUrl(question);
  if (isExternalReiUrl()) {
    window.open(url, "_blank", "noopener,noreferrer");
    return;
  }
  window.location.href = url;
}
