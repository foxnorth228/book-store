export interface DataGridMessages {
  rowsPerPage: string;
  noResults: string;
  range: (p: { start: number; end: number; total: number }) => string;
  previousPage: string;
  nextPage: string;
  page: (page: number) => string;
}

export interface DataGridConfig {
  messages: DataGridMessages;
  pageSizeOptions: number[];
  defaultPageSize: number;
}

export type DataGridConfigInput = Partial<Omit<DataGridConfig, "messages">> & {
  messages?: Partial<DataGridMessages>;
};
