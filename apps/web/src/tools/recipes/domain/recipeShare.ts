import type { Locale } from "@shared/locales";
import { formatMinutes } from "./duration";
import { plain, type Recipe } from "./recipe";

/** What gets shared: a link for a recipe everyone has, or the whole recipe as text. */
export type SharedRecipe = { title: string; text: string; url?: string };

/** A link that opens this recipe in this language. `appUrl` is the app's address, without query or hash. */
export const recipeLink = (appUrl: string, id: string, locale: Locale): string =>
  `${appUrl}?lang=${locale}#/recipes/${encodeURIComponent(id)}`;

/** The recipe as plain text, readable in any chat or email. */
export function recipeAsText(recipe: Recipe): string {
  const intro = [recipe.subtitle, recipe.totalMinutes !== null && `⏱ ${formatMinutes(recipe.totalMinutes)}`];
  const sections = recipe.sections.map((section) => {
    const lines = section.blocks.flatMap((block) => {
      if (block.kind === "bullets") return block.items.map((item) => `• ${plain(item)}`);
      return [block.kind === "step" ? `${block.number}. ${plain(block.text)}` : plain(block.text)];
    });
    return [section.title, ...lines].filter(Boolean).join("\n");
  });
  return [recipe.title, ...intro, ...sections].filter(Boolean).join("\n\n");
}

/** An imported recipe only exists on this device, so a link would be empty for anyone else: share its text. */
export function shareRecipe(recipe: Recipe, imported: boolean, appUrl: string, locale: Locale): SharedRecipe {
  return imported
    ? { title: recipe.title, text: recipeAsText(recipe) }
    : { title: recipe.title, text: recipe.title, url: recipeLink(appUrl, recipe.id, locale) };
}
