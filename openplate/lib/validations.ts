// Shared validation schemas placeholder
// Replace with Zod schemas when Zod is added as a dependency

export function validateSubmissionTitle(title: string) {
  return title.length >= 1 && title.length <= 200;
}

export function validateIngredientList(list: string) {
  return list.length >= 1;
}
