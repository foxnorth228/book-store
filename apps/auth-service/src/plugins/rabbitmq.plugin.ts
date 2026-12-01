import { RabbitMQClient } from "@org/rabbitmq";
import { getRabbitmqUrlByConfig } from "@org/shared";
import fp from "fastify-plugin";
import { pluginMeta } from "./_config";

const rabbitmqPlugin = fp(async (app) => {
  const rabbitmqUrl = getRabbitmqUrlByConfig(app.config.env);
  const rabbitmqClient = new RabbitMQClient({ url: rabbitmqUrl });
  await rabbitmqClient.connect();
  app.decorate("rabbitmq", rabbitmqClient);
}, pluginMeta.rabbitmq);

declare module "fastify" {
  interface FastifyInstance {
    rabbitmq: RabbitMQClient;
  }
}

export default rabbitmqPlugin;
