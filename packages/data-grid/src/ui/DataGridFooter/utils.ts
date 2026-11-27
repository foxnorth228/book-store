import { PageItem } from "./DataGridFooter.types";

export function getVisiblePages(pageCount: number, currentPage: number): PageItem[] {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  const pages = new Set([
    1,
    2,
    pageCount - 1,
    pageCount,
    currentPage - 1,
    currentPage,
    currentPage + 1,
  ]);

  const sortedPages = [...pages]
    .filter((page) => page >= 1 && page <= pageCount)
    .sort((a, b) => a - b);

  const result: PageItem[] = [];

  for (let index = 0; index < sortedPages.length; index++) {
    const page = sortedPages[index];
    const previousPage = sortedPages[index - 1];

    if (previousPage !== undefined) {
      const gap = page - previousPage;

      if (gap === 2) {
        result.push(previousPage + 1);
      } else if (gap > 2) {
        result.push("ellipsis");
      }
    }

    result.push(page);
  }

  return result;
}
