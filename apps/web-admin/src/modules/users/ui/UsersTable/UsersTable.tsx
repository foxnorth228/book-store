import { DataGrid, useDataGridSource } from "@org/data-grid";
import { FC } from "react";
import { UsersApi } from "../../api/users.api";
import { useColumns } from "./columns";
import { keepPreviousData } from "@tanstack/react-query";

type UsersTableProps = object;

export const UsersTable: FC<UsersTableProps> = () => {
  const columns = useColumns();

  const tableProps = useDataGridSource({
    queryKey: ["users"],
    queryFn: async ({ pagination, sorting, filters, signal }) => {
      const result = await UsersApi.getUsers({ pagination, sorting, filters }, { signal });

      return result.data;
    },
    options: {
      placeholderData: keepPreviousData,
      staleTime: 30,
    },
  });

  return (
    <DataGrid
      data={tableProps.data?.items ?? []}
      columns={columns}
      pagination={{
        enabled: true,
        mode: "server",
        strategy: "state",
        state: tableProps.pagination,
        onPaginationChange: tableProps.setPagination,
      }}
    />
  );
};
