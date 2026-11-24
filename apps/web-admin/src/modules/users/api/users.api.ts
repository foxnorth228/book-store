import { SERVICES_ROUTES } from "@app/routing";
import { createHttpAuthClient } from "@modules/auth";
import { adminContracts, AdminUsersListRes } from "@org/contracts";

export const UsersApi = {
  httpClient: createHttpAuthClient({ baseUrl: SERVICES_ROUTES.ADMIN }),
  getUsers() {
    return this.httpClient.get<AdminUsersListRes>(adminContracts.usersList.path);
  },
};
