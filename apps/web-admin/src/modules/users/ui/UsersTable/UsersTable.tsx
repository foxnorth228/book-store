import { DataGrid, useDataGridSource } from "@org/data-grid";
import { FC } from "react";
import { UsersApi } from "../../api/users.api";
import { useColumns } from "./columns";

type UsersTableProps = object;

export const UsersTable: FC<UsersTableProps> = () => {
  const columns = useColumns();

  const tableProps = useDataGridSource({
    queryKey: ["users"],
    queryFn: async () => {
      try {
        const result = await UsersApi.getUsers();

        return result.data;
      } catch (e) {
        console.error(e);

        return {
          items: [],
          pagination: {
            page: 0,
            pageSize: 20,
            total: 0,
            totalPages: 0,
          },
        };
      }
    },
  });

  console.log(columns);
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
