import fp from "fastify-plugin";
import fastifyJwt from "@fastify/jwt";

export default fp(async (fastify) => {
  const secret = fastify.config?.JWT_SECRET || process.env.JWT_SECRET || "secret";

  fastify.register(fastifyJwt, {
    secret,
    sign: { expiresIn: "1h" },
  });
});
