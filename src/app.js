import Fastify from "fastify";
import env from "./plugins/env.js";
import db from "./plugins/db.js";
import productRoutes from "./modules/product/product.routes.js";
import jwt from "./plugins/jwt.js";
import authRoutes from "./modules/auth/auth.routes.js";
export function buildApp() {
  const app = Fastify({ logger: true });
  app.register(env);
  app.register(db);
  app.register(jwt);
  app.register(authRoutes, { prefix: "/api" });
  app.register(productRoutes, { prefix: "/api" });
  return app;
}
