import { expect, test } from "bun:test";
import { parseRecipeRoute, sectionHref } from "./useRecipeRoute";

test("contents, sections and recipes each have an address", () => {
  expect(parseRecipeRoute("")).toEqual({ page: "contents" });
  expect(parseRecipeRoute("#/recipes")).toEqual({ page: "contents" });
  expect(parseRecipeRoute(sectionHref("soup"))).toEqual({ page: "section", course: "soup" });
  expect(parseRecipeRoute(sectionHref(null))).toEqual({ page: "section", course: null });
  expect(parseRecipeRoute("#/recipes/07")).toEqual({ page: "recipe", id: "07" });
  expect(parseRecipeRoute("#/recipes/in/brunch")).toEqual({ page: "contents" });
});
