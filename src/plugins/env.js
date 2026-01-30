import fp from "fastify-plugin";
import fastifyEnv from "@fastify/env";

export default fp(async (fastify) => {
  fastify.register(fastifyEnv, {
    schema: {
      type: "object",
      required: ["PORT", "DB_HOST", "DB_USER", "DB_NAME"],
      properties: {
        PORT: { type: "number", default: 8989 },
        DB_HOST: { type: "string" },
        DB_USER: { type: "string" },
        DB_PASSWORD: { type: "string" },
        DB_NAME: { type: "string" },
        API_KEY: { type: "string", default: "secret" },
        JWT_SECRET: { type: "string", default: "jwtsecret" },
        LOGIN_USERNAME: { type: "string", default: "admin" },
        LOGIN_PASSWORD: { type: "string", default: "password" },
      },
    },
    dotenv: true,
  });
});
