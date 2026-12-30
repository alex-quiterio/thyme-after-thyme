/** Where a list was scrolled to when you left it, so "back" returns you to the same spot on that page only. */
let saved = { page: "", y: 0 };
const page = () => window.location.hash || "#/recipes";
export const rememberListScroll = () => {
  saved = { page: page(), y: window.scrollY };
};
export const savedListScroll = () => (saved.page === page() ? saved.y : 0);
