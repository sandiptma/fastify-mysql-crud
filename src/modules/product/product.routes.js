import { ProductController } from "./product.controller.js";
import {
  createProductSchema,
  updateProductSchema,
  idParamSchema,
} from "./product.schema.js";
import requireAuth from "../../middleware/auth.middleware.js";

export default async function (fastify) {
  fastify.get("/products", ProductController.getAll);
  fastify.get(
    "/products/:id",
    { schema: { params: idParamSchema } },
    ProductController.getById,
  );
  fastify.post(
    "/products",
    { schema: { body: createProductSchema }, preHandler: requireAuth },
    ProductController.create,
  );
  fastify.put(
    "/products/:id",
    {
      schema: { params: idParamSchema, body: updateProductSchema },
      preHandler: requireAuth,
    },
    ProductController.update,
  );
  fastify.delete(
    "/products/:id",
    { schema: { params: idParamSchema }, preHandler: requireAuth },
    ProductController.remove,
  );
}
