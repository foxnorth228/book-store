import { PluginMetadata } from "fastify-plugin";

export const pluginName = {
  accessControl: "access-control",
  cookies: "cookies",
  grpcClient: "grpc-client",
  jwt: "jwt",
  prisma: "prisma",
  rabbitmq: "rabbitmq",
  swagger: "swagger",
} as const;

const FASTIFY_VERSION = "5.x";

export const pluginMeta = {
  accessControl: {
    name: pluginName.accessControl,
    fastify: FASTIFY_VERSION,
    dependencies: [pluginName.grpcClient, pluginName.jwt, pluginName.swagger],
  },
  cookies: {
    name: pluginName.cookies,
    fastify: FASTIFY_VERSION,
  },
  grpcClient: {
    name: pluginName.grpcClient,
    fastify: FASTIFY_VERSION,
  },
  jwt: {
    name: pluginName.jwt,
    fastify: FASTIFY_VERSION,
  },
  prisma: {
    name: pluginName.prisma,
    fastify: FASTIFY_VERSION,
  },
  rabbitmq: {
    name: pluginName.rabbitmq,
    fastify: FASTIFY_VERSION,
  },
  swagger: {
    name: pluginName.swagger,
    fastify: FASTIFY_VERSION,
  },
} satisfies Record<string, PluginMetadata>;
