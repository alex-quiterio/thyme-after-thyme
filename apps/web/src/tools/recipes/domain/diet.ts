import { fold } from "@shared/text";

/** Vegan recipes are vegetarian too; see `suits`. */
export type Diet = "vegan" | "vegetarian";

/** Reads "vegan" or "vegetarian", in any of the app's languages ("vegana", "vegetariano"…). Null for anything else. */
export function parseDiet(text: string): Diet | null {
  const word = fold(text).trim();
  if (/^vegan[oa]?$/.test(word)) return "vegan";
  if (/^vegetarian[oa]?$/.test(word)) return "vegetarian";
  return null;
}

/** Can someone on `wanted` eat a recipe marked `diet`? */
export const suits = (diet: Diet | null, wanted: Diet): boolean => diet === wanted || (wanted === "vegetarian" && diet === "vegan");
