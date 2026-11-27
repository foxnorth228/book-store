import { PaginationState, RowData } from "@tanstack/react-table";
import { useDataGridReturnType } from "../../model/hooks/useDataGrid";

export type PageItem = number | "ellipsis";

export interface DataGridFooterProps<TData extends RowData> {
  table: useDataGridReturnType<TData>;
  pageSizeOptions?: number[];
}

export interface DataGridFooterViewProps {
  pagination: PaginationState;
  total: number;
  pageCount: number;
  pageSizeOptions: number[];
  onPageChange: (pageIndex: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}
