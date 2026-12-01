import { FastifyInstance } from "fastify";

import { accessConfig } from "./access.config.js";
import { AccessController } from "./access.controller.js";
import { accessRoutes } from "./access.routes.js";
import { accessSchemas } from "./access.schema.js";
import { AccessService } from "./access.service.js";
import { AccessRepository } from "./access.repository.js";

async function AccessModule(app: FastifyInstance) {
  app.decorate(accessConfig.repositoryName, new AccessRepository(app));
  app.decorate(accessConfig.serviceName, new AccessService(app));
  app.decorate(accessConfig.controllerName, new AccessController(app));

  for (const schema of accessSchemas) {
    app.addSchema(schema);
  }

  app.register(accessRoutes);
}

export default AccessModule;
