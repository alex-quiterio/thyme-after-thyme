import { expect, test } from "bun:test";
import { parseRecipe } from "./recipe";
import { shareRecipe } from "./recipeShare";

const APP = "https://example.com/book/";
const toast = parseRecipe(
  "07 — Tomato toast",
  "# Tomato toast\n\n*Quick lunch.*\n\n⏱ 10 min\n\n## Ingredients\n  - 2 slices **sourdough**\n  - 1 tomato\n\n## Method\nToast for 3 minutes.\n\nAdd the tomato.",
);

test("a recipe from the default book is shared as a link in the language being read", () => {
  expect(shareRecipe(toast, false, APP, "pt")).toEqual({
    title: "Tomato toast",
    text: "Tomato toast",
    url: "https://example.com/book/?lang=pt#/recipes/07",
  });
});

test("an imported recipe is shared as plain text, without a link", () => {
  expect(shareRecipe(toast, true, APP, "en")).toEqual({
    title: "Tomato toast",
    text: "Tomato toast\n\nQuick lunch.\n\n⏱ 10 min\n\nIngredients\n• 2 slices sourdough\n• 1 tomato\n\nMethod\n1. Toast for 3 minutes.\n2. Add the tomato.",
  });
});
