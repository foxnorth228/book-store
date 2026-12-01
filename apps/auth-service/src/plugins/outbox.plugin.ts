import fp from "fastify-plugin";
import { outboxPlugin, PrismaOutboxStore, RabbitOutboxPublisher } from "@org/fastify-plugins";
import { AuthEvents } from "@org/contracts";
import { pluginMeta } from "./_config";

export default fp(async (app) => {
  await app.register(outboxPlugin, {
    store: new PrismaOutboxStore(app.prisma),
    publisher: new RabbitOutboxPublisher(app.rabbitmq, AuthEvents.exchangeKey),
  });
}, pluginMeta.outbox);
