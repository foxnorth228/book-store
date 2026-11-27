import { DataGridConfigInput, DataGridProvider } from "@org/data-grid";
import { PropsWithChildren, useMemo } from "react";
import { useTranslation } from "react-i18next";

export function AppDataGridConfigProvider({ children }: PropsWithChildren) {
  const { t } = useTranslation();

  const config = useMemo<DataGridConfigInput>(
    () => ({
      messages: {
        rowsPerPage: t((w) => w.rowsPerPage, { ns: "dataGrid" }),
        noResults: t((w) => w.noResults, { ns: "dataGrid" }),
        range: (p) => t((w) => w.range, { ns: "dataGrid", ...p }),
        previousPage: t((w) => w.previousPage, { ns: "dataGrid" }),
        nextPage: t((w) => w.nextPage, { ns: "dataGrid" }),
        page: (page) => t((w) => w.page, { ns: "dataGrid", page }),
      },
      pageSizeOptions: [20, 50, 100],
      defaultPageSize: 20,
    }),
    [t],
  );

  return <DataGridProvider config={config}>{children}</DataGridProvider>;
}
