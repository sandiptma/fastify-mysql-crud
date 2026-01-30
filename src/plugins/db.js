import fp from "fastify-plugin";
import mysql from "mysql2/promise";

export default fp(async (fastify) => {
  const pool = mysql.createPool({
    host: fastify.config.DB_HOST,
    user: fastify.config.DB_USER,
    password: fastify.config.DB_PASSWORD,
    database: fastify.config.DB_NAME,
  });

  fastify.decorate("db", pool);

  fastify.addHook("onClose", async () => {
    await pool.end();
  });
});
