import { accessControlPlugin } from "@org/fastify-plugins";
import { isAuthServiceUnavailable } from "@org/grpc";
import fp from "fastify-plugin";

import { checkHaveUserPermission } from "../libs/access/check-have-user-permission";
import { pluginMeta } from "./_config";

export default fp(async (app) => {
  await app.register(accessControlPlugin, {
    check: async (accountId, action) => {
      try {
        return checkHaveUserPermission(app, accountId, action);
      } catch (err) {
        app.log.error({ err }, "auth-service permission check failed");
        throw isAuthServiceUnavailable(err)
          ? app.httpErrors.serviceUnavailable()
          : app.httpErrors.internalServerError();
      }
    },
  });
}, pluginMeta.accessControl);
