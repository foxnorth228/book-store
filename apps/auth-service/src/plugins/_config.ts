import { PluginMetadata } from "fastify-plugin";

export const pluginName = {
  accessControl: "access-control",
  cookies: "cookies",
  grpcServer: "grpc-client",
  jwt: "jwt",
  outbox: "auth-outbox",
  prisma: "prisma",
  rabbitmq: "rabbitmq",
  redis: "redis-app",
  swagger: "swagger",
} as const;

const FASTIFY_VERSION = "5.x";

export const pluginMeta = {
  accessControl: {
    name: pluginName.accessControl,
    fastify: FASTIFY_VERSION,
    dependencies: [pluginName.jwt, pluginName.swagger],
  },
  cookies: {
    name: pluginName.cookies,
    fastify: FASTIFY_VERSION,
  },
  grpcServer: {
    name: pluginName.grpcServer,
    fastify: FASTIFY_VERSION,
    dependencies: [pluginName.prisma],
  },
  jwt: {
    name: pluginName.jwt,
    fastify: FASTIFY_VERSION,
  },
  outbox: {
    name: pluginName.outbox,
    dependencies: [pluginName.prisma, pluginName.rabbitmq],
  },
  prisma: {
    name: pluginName.prisma,
    fastify: FASTIFY_VERSION,
  },
  rabbitmq: {
    name: pluginName.rabbitmq,
    fastify: FASTIFY_VERSION,
  },
  redis: {
    name: pluginName.redis,
    fastify: FASTIFY_VERSION,
  },
  swagger: {
    name: pluginName.swagger,
    fastify: FASTIFY_VERSION,
  },
} satisfies Record<string, PluginMetadata>;
