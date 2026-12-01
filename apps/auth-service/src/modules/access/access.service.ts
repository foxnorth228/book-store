import { BaseService } from "@org/fastify";

import { accessConfig } from "./access.config";
import { AccessRepository } from "./access.repository";
import { Role } from "../../libs/prisma/enums";
import { AuthAction } from "@org/contracts";

export class AccessService extends BaseService<AccessRepository> {
  protected readonly repositoryKey = accessConfig.repositoryName;

  async checkHaveUserPermission(accountId: string, permission: string) {
    return this.repository.checkHaveUserPermission(accountId, permission);
  }

  async getRolesList() {
    const rows = await this.repository.getAllRolePermissions();

    const byRole = new Map<Role, string[]>();
    for (const { role, permission } of rows) {
      const list = byRole.get(role);
      if (list) list.push(permission);
      else byRole.set(role, [permission]);
    }

    return Object.values(Role).map((role) => ({
      role,
      permissions: byRole.get(role) ?? [],
    }));
  }

  async getPermissionsList() {
    const rows = await this.repository.getAllRolePermissions();

    const byPermission = new Map<string, Role[]>();
    for (const { role, permission } of rows) {
      const list = byPermission.get(permission);
      if (list) list.push(role);
      else byPermission.set(permission, [role]);
    }

    const roleOrder = Object.values(Role);
    const codes = new Set<string>([...Object.values(AuthAction), ...byPermission.keys()]);

    return [...codes].sort().map((code) => ({
      code,
      roles: (byPermission.get(code) ?? []).sort(
        (a, b) => roleOrder.indexOf(a) - roleOrder.indexOf(b),
      ),
    }));
  }
}
