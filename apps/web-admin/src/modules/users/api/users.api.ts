import { SERVICES_ROUTES } from "@app/routing";
import { createHttpAuthClient } from "@modules/auth";
import { adminContracts, AdminUsersListRes, serializeTableQuery, TableQuery } from "@org/contracts";
import { RequestOptions } from "@org/http";

export const UsersApi = {
  httpClient: createHttpAuthClient({ baseUrl: SERVICES_ROUTES.ADMIN }),
  getUsers(query: TableQuery, options: RequestOptions) {
    const queryParams = new URLSearchParams(serializeTableQuery(query));
    console.log(queryParams.toString());
    return this.httpClient.get<AdminUsersListRes>(
      `${adminContracts.usersList.path}?${queryParams.toString()}`,
      options,
    );
  },
};
