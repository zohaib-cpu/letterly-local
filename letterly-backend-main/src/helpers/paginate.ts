/**
 * Paginates an array of items based on page and take parameters
 * @param items The array of items to paginate
 * @param params The pagination parameters (page and take)
 * @returns An array containing only the items for the requested page
 */
export function paginate<T>(items: T[], params: any): T[] {
  const { take, skip } = params;

  // Return the slice of the array for the current page
  return items.slice(skip, skip + take);
}
