import { useSyncExternalStore } from "react";
import { courses, type Course } from "@recipes/domain/course";

const subscribe = (listener: () => void) => {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
};
const read = () => window.location.hash;

/** Null is the section for recipes without a course. */
export type SectionId = Course | null;
export type RecipeRoute = { page: "contents" } | { page: "section"; course: SectionId } | { page: "recipe"; id: string };

export const CONTENTS = "#/recipes";
export const sectionHref = (course: SectionId) => `#/recipes/in/${course ?? "other"}`;

/** `#/recipes` is the contents page, `#/recipes/in/<course>` one section, `#/recipes/<id>` a recipe. */
export function parseRecipeRoute(hash: string): RecipeRoute {
  const section = hash.match(/^#\/recipes\/in\/([^/]+)$/)?.[1];
  if (section === "other") return { page: "section", course: null };
  const course = courses.find((c) => c === section);
  if (course) return { page: "section", course };
  const id = hash.match(/^#\/recipes\/([^/]+)$/)?.[1];
  return id ? { page: "recipe", id: decodeURIComponent(id) } : { page: "contents" };
}

export function useRecipeRoute(): RecipeRoute {
  return parseRecipeRoute(useSyncExternalStore(subscribe, read));
}
