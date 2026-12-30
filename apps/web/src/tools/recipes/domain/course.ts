import { fold } from "@shared/text";

/** In the order the list shows them. */
export const courses = ["starter", "soup", "main", "dessert", "drink", "sauce"] as const;
export type Course = (typeof courses)[number];

const WORDS: Record<Course, RegExp> = {
  starter: /^(starters?|sides?|side dish|salad|entrada|acompanhamento|salada|antipasto|contorno|insalata)$/,
  soup: /^(soups?|sopa|zuppa|minestra)$/,
  main: /^(main|mains|main course|prato principal|piatto principale)$/,
  dessert: /^(desserts?|cake|sobremesa|bolo|dolce|torta)$/,
  drink: /^(drinks?|juice|smoothie|bebida|sumo|batido|bevanda|succo|frullato)$/,
  sauce: /^(sauces?|dip|basics?|molho|salsa)$/,
};

/** Reads a course in any of the app's languages ("soup", "sobremesa", "piatto principale"…). Null for anything else. */
export function parseCourse(text: string): Course | null {
  const word = fold(text).trim();
  return courses.find((c) => WORDS[c].test(word)) ?? null;
}

/** Splits a list by course, in book order. Items without a course come last; empty groups are left out. */
export function byCourse<T extends { course: Course | null }>(items: T[]): Array<{ course: Course | null; items: T[] }> {
  return [...courses, null]
    .map((course) => ({ course, items: items.filter((r) => r.course === course) }))
    .filter((g) => g.items.length > 0);
}
