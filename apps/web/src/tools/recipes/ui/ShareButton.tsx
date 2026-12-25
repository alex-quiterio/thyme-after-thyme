import { useEffect, useState } from "react";
import { ShareIcon } from "@shared/icons";
import { share } from "@shared/share";
import { useLocale, useMessages } from "@shared/useLocale";
import type { Recipe } from "@recipes/domain/recipe";
import { shareRecipe } from "@recipes/domain/recipeShare";
import { messages } from "./messages";

export function ShareButton({ recipe, imported }: { recipe: Recipe; imported: boolean }) {
  const m = useMessages(messages);
  const locale = useLocale();
  const [notice, setNotice] = useState<"copied" | "failed" | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(timeout);
  }, [notice]);

  const onShare = async () => {
    const appUrl = window.location.origin + window.location.pathname;
    const outcome = await share(shareRecipe(recipe, imported, appUrl, locale));
    setNotice(outcome === "copied" || outcome === "failed" ? outcome : null);
  };

  return (
    <button className="chip" onClick={() => void onShare()}>
      <ShareIcon className="chip__icon" />
      <span aria-live="polite">{notice === "copied" ? m.shareCopied : notice === "failed" ? m.shareFailed : m.share}</span>
    </button>
  );
}
