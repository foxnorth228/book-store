import { createColumnHelper } from "@tanstack/react-table";

import type { AdminUsersListResItem } from "@org/contracts";
import type { useDataGridReturnType } from "@org/data-grid";
import { useTranslation } from "react-i18next";
import { useMemo } from "react";
import { formatDateTime } from "@shared/lib";

const columnHelper = createColumnHelper<
  useDataGridReturnType<AdminUsersListResItem>["_features"],
  AdminUsersListResItem
>();

export const useColumns = () => {
  const { t, i18n } = useTranslation();

  return useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("email", {
          header: "Email",
          cell: (info) => info.getValue() ?? "—",
          size: 150,
        }),
        columnHelper.accessor(
          (row) => [row.firstName, row.surname].filter(Boolean).join(" ") || null,
          {
            id: "fullName",
            header: "Name",
            cell: (info) => info.getValue() ?? "—",
            enableSorting: false,
            size: 150,
          },
        ),
        columnHelper.accessor("nickname", {
          header: "Nickname",
          cell: (info) => info.getValue() ?? "—",
          enableSorting: false,
          size: 150,
        }),
        columnHelper.accessor("emailVerifiedAt", {
          header: "Email verified",
          cell: (info) => formatDateTime(info.getValue(), i18n.language),
          size: 150,
        }),
        columnHelper.accessor("accountCreatedAt", {
          header: "Registered",
          cell: (info) => formatDateTime(info.getValue(), i18n.language),
          size: 150,
        }),
      ]),
    [t, i18n],
  );
};
