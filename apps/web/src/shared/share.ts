export type ShareContent = { title: string; text: string; url?: string };
export type ShareOutcome = "shared" | "copied" | "cancelled" | "failed";

/** Opens the device's share sheet, or copies to the clipboard where there isn't one. */
export async function share(content: ShareContent): Promise<ShareOutcome> {
  if (typeof navigator.share === "function") {
    try {
      await navigator.share(content);
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "cancelled";
      // the share sheet is there but refused: copy instead
    }
  }
  try {
    await navigator.clipboard.writeText([content.text, content.url].filter(Boolean).join("\n"));
    return "copied";
  } catch {
    return "failed";
  }
}
