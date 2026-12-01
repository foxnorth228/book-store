import { BaseRepository } from "@org/fastify";
import { PrismaClient } from "../../libs/prisma/client";

export class AccessRepository extends BaseRepository<PrismaClient> {
  protected readonly databaseKey = "";

  async checkHaveUserPermission(accountId: string, permission: string) {
    const [overrides, roles] = await Promise.all([
      this.app.prisma.accountPermission.findMany({
        where: { accountId, permission },
        select: { effect: true },
      }),
      this.app.prisma.accountRole.findMany({
        where: { accountId },
        select: { role: true },
      }),
    ]);

    if (overrides.some((o) => o.effect === "deny")) return false;
    if (overrides.some((o) => o.effect === "allow")) return true;

    if (roles.length === 0) return false;

    const granted = await this.app.prisma.rolePermission.count({
      where: {
        permission,
        role: { in: roles.map((r) => r.role) },
      },
    });

    return granted > 0;
  }

  async getAllRolePermissions() {
    return await this.app.prisma.rolePermission.findMany({
      select: { role: true, permission: true },
    });
  }
}
