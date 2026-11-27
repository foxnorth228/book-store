import {
  DataGridConfig,
  DataGridConfigInput,
  DataGridMessages,
} from "../model/types/data-grid-config";
import { createDataGridConfigContext } from "../model/create-data-grid-config-context";

export const dataGridDefaultMessages: DataGridMessages = {
  rowsPerPage: "Rows per page",
  noResults: "No results.",
  range: ({ start, end, total }) => `${start}–${end} of ${total}`,
  previousPage: "Previous page",
  nextPage: "Next page",
  page: (page) => `Page ${page}`,
};

export const defaultConfig: DataGridConfig = {
  messages: dataGridDefaultMessages,
  pageSizeOptions: [10, 25, 50, 100],
  defaultPageSize: 20,
};

export const { Provider: DataGridProvider, useConfig: useDataGridConfig } =
  createDataGridConfigContext<DataGridConfig, DataGridConfigInput>(
    defaultConfig,
    (base, input) => ({
      ...base,
      ...input,
      messages: { ...base.messages, ...input.messages },
    }),
  );
