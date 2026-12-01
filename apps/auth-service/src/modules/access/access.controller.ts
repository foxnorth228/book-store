import { BaseController } from "@org/fastify";

import { accessConfig } from "./access.config";
import { AccessService } from "./access.service";

export class AccessController extends BaseController<AccessService> {
  protected override serviceKey = accessConfig.serviceName;
}
