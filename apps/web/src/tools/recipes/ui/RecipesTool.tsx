import { useEffect, useSyncExternalStore } from "react";
import type { RecipeBook } from "@recipes/application/recipeBook";
import { setDetailTitle } from "@shared/pageTitle";
import { useLocale, useMessages } from "@shared/useLocale";
import { savedListScroll } from "./listScroll";
import { messages } from "./messages";
import { RecipeList } from "./RecipeList";
import { RecipeView } from "./RecipeView";
import { useRecipeRoute } from "./useRecipeRoute";

export function RecipesTool({ book }: { book: RecipeBook }) {
  const m = useMessages(messages);
  const route = useRecipeRoute();
  const id = route.page === "recipe" ? route.id : null;
  const course = route.page === "section" ? route.course : undefined; // undefined: the contents page
  useSyncExternalStore(book.subscribe, book.version); // re-render when recipes or ticks change
  const shelf = book.in(useLocale());
  const recipe = id ? shelf.find(id) : undefined;

  const title = recipe?.title ?? (course === undefined ? null : course ? m.courses[course] : m.noCourse);

  // a page opens at its top; going back to a list returns to where you were
  useEffect(() => {
    window.scrollTo(0, id ? 0 : savedListScroll());
  }, [id, course]);

  useEffect(() => {
    setDetailTitle(title);
    return () => setDetailTitle(null);
  }, [title]);

  return recipe ? <RecipeView key={recipe.id} book={book} shelf={shelf} recipe={recipe} /> : <RecipeList book={book} shelf={shelf} section={course} />;
}
