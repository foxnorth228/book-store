import { Field, Pagination, Select } from "@org/ui";
import type { RowData } from "@tanstack/react-table";
import type { Key } from "react";

import { getVisiblePages } from "./utils";
import { DataGridFooterProps, DataGridFooterViewProps } from "./DataGridFooter.types";
import { DEFAULT_PAGE_SIZE_OPTIONS } from "./config";

export function DataGridFooter<TData extends RowData>({
  table,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
}: DataGridFooterProps<TData>) {
  return (
    <table.Subscribe selector={(state) => state.pagination}>
      {(pagination) => (
        <DataGridFooterView
          pagination={pagination}
          total={table.getRowCount()}
          pageCount={table.getPageCount()}
          pageSizeOptions={pageSizeOptions}
          onPageChange={(pageIndex) => table.setPageIndex(pageIndex)}
          onPageSizeChange={(pageSize) => table.setPagination({ pageIndex: 0, pageSize })}
        />
      )}
    </table.Subscribe>
  );
}

export function DataGridFooterView({
  pagination: { pageIndex, pageSize },
  total,
  pageCount,
  pageSizeOptions,
  onPageChange,
  onPageSizeChange,
}: DataGridFooterViewProps) {
  const currentPage = pageIndex + 1;
  const canPrevious = pageIndex > 0;
  const canNext = currentPage < pageCount;

  const start = total === 0 ? 0 : pageIndex * pageSize + 1;
  const end = Math.min(currentPage * pageSize, total);

  const visiblePages = getVisiblePages(pageCount, currentPage);

  const options = pageSizeOptions.includes(pageSize)
    ? pageSizeOptions
    : [...pageSizeOptions, pageSize].sort((a, b) => a - b);

  const handlePageSizeChange = (key: Key | null) => {
    if (key !== null) onPageSizeChange(Number(key));
  };

  return (
    <div className="flex w-full items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Field orientation="horizontal" className="w-fit">
          <Field.Label htmlFor="data-grid-page-size">Rows per page</Field.Label>

          <Select selectedKey={String(pageSize)} onSelectionChange={handlePageSizeChange}>
            <Select.Trigger className="w-20" id="data-grid-page-size">
              <Select.Value />
            </Select.Trigger>

            <Select.Content placement="bottom start">
              <Select.Group>
                {options.map((size) => (
                  <Select.Item key={size} id={String(size)}>
                    {size}
                  </Select.Item>
                ))}
              </Select.Group>
            </Select.Content>
          </Select>
        </Field>

        <span className="text-muted-foreground text-sm whitespace-nowrap" aria-live="polite">
          {start}–{end} of {total}
        </span>
      </div>

      {pageCount > 1 && (
        <Pagination className="mx-0 w-auto justify-end">
          <Pagination.Content>
            <Pagination.Item>
              <Pagination.Previous
                text=""
                size="icon"
                aria-label="Previous page"
                disabled={!canPrevious}
                onClick={() => onPageChange(pageIndex - 1)}
              />
            </Pagination.Item>

            {visiblePages.map((page, index) => (
              <Pagination.Item key={page === "ellipsis" ? `ellipsis-${index}` : page}>
                {page === "ellipsis" ? (
                  <Pagination.Ellipsis />
                ) : (
                  <Pagination.Link
                    size="icon"
                    aria-label={`Page ${page}`}
                    aria-current={page === currentPage ? "page" : undefined}
                    isActive={page === currentPage}
                    onClick={() => onPageChange(page - 1)}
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
                aria-label="Next page"
                disabled={!canNext}
                onClick={() => onPageChange(pageIndex + 1)}
              />
            </Pagination.Item>
          </Pagination.Content>
        </Pagination>
      )}
    </div>
  );
}
