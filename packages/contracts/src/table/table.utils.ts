import { TableQuery } from "./table.schemas.js";
import { SortOrder } from "./table.types.js";

export function serializeTableQuery(q: TableQuery): Record<string, string> {
  const params: Record<string, string> = {
    page: String(q.pagination.page),
    pageSize: String(q.pagination.pageSize),
  };

  if (q.sorting.length) {
    params.sort = q.sorting.map((s) => (s.order === SortOrder.DEC ? "-" : "") + s.field).join(",");
  }
  if (q.search) params.search = q.search;
  if (q.filters.length) params.filters = JSON.stringify(q.filters);

  return params;
}
