export default async function (fastify) {
  fastify.post("/auth/login", async (request, reply) => {
    const { username, password } = request.body || {};

    const expectedUser = fastify.config.LOGIN_USERNAME || "admin";
    const expectedPass = fastify.config.LOGIN_PASSWORD || "password";

    if (username !== expectedUser || password !== expectedPass) {
      reply.code(401);
      return { error: "Invalid credentials" };
    }

    const token = fastify.jwt.sign({ sub: username });
    return { token };
  });
}
