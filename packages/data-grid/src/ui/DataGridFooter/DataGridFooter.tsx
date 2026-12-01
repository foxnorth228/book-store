import { Field, Pagination, Select } from "@org/ui";
import type { RowData } from "@tanstack/react-table";

import { getVisiblePages } from "./utils";
import { DataGridFooterProps } from "./DataGridFooter.types";
import { useDataGridConfig } from "../../config/data-grid-config";

export function DataGridFooter<TData extends RowData>({
  table,
  pageSizeOptions,
}: DataGridFooterProps<TData>) {
  const { messages: m, pageSizeOptions: defaultSizes } = useDataGridConfig();

  return (
    <table.Subscribe selector={(state) => state.pagination}>
      {({ pageIndex, pageSize }) => {
        const total = table.getRowCount();
        const pageCount = table.getPageCount();
        const currentPage = pageIndex + 1;

        const start = total === 0 ? 0 : pageIndex * pageSize + 1;
        const end = Math.min(currentPage * pageSize, total);

        const sizes = pageSizeOptions ?? defaultSizes;
        const options = sizes.includes(pageSize)
          ? sizes
          : [...sizes, pageSize].sort((a, b) => a - b);

        return (
          <div className="flex w-full items-center justify-between gap-4 p-2">
            <div className="flex items-center gap-3">
              <Field orientation="horizontal" className="w-fit">
                <Field.Label id="data-grid-page-size-label">{m.rowsPerPage}</Field.Label>

                <Select
                  name="data-grid-page-size"
                  aria-labelledby="data-grid-page-size-label"
                  selectedKey={String(pageSize)}
                  onSelectionChange={(key: number) => {
                    if (key !== null) table.setPagination({ pageIndex: 0, pageSize: Number(key) });
                  }}
                >
                  <Select.Trigger className="w-20">
                    <Select.Value />
                  </Select.Trigger>

                  <Select.Content placement="bottom start">
                    <Select.Group>
                      {options.map((size) => (
                        <Select.Item key={size} id={String(size)}>
                          {String(size)}
                        </Select.Item>
                      ))}
                    </Select.Group>
                  </Select.Content>
                </Select>
              </Field>

              <span className="text-muted-foreground text-sm whitespace-nowrap" aria-live="polite">
                {m.range({ start, end, total })}
              </span>
            </div>

            {pageCount > 1 && (
              <Pagination className="mx-0 w-auto justify-end">
                <Pagination.Content>
                  <Pagination.Item>
                    <Pagination.Previous
                      text=""
                      size="icon"
                      aria-label={m.previousPage}
                      disabled={pageIndex === 0}
                      onClick={() => table.setPageIndex(pageIndex - 1)}
                    />
                  </Pagination.Item>

                  {getVisiblePages(pageCount, currentPage).map((page, index) => (
                    <Pagination.Item key={page === "ellipsis" ? `ellipsis-${index}` : page}>
                      {page === "ellipsis" ? (
                        <Pagination.Ellipsis />
                      ) : (
                        <Pagination.Link
                          size="icon"
                          aria-label={m.page(page)}
                          aria-current={page === currentPage ? "page" : undefined}
                          isActive={page === currentPage}
                          onClick={() => table.setPageIndex(page - 1)}
                        >
                          {page}
                        </Pagination.Link>
                      )}
                    </Pagination.Item>
                  ))}

                  <Pagination.Item>
                    <Pagination.Next
                      text=""
                      size="icon"
                      aria-label={m.nextPage}
                      disabled={currentPage >= pageCount}
                      onClick={() => table.setPageIndex(pageIndex + 1)}
                    />
                  </Pagination.Item>
                </Pagination.Content>
              </Pagination>
            )}
          </div>
        );
      }}
    </table.Subscribe>
  );
}
