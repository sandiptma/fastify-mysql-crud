import { ProductService } from "./product.service.js";

export const ProductController = {
  async getAll(req) {
    return ProductService.findAll(req.server.db);
  },

  async getById(req, reply) {
    const product = await ProductService.findById(
      req.server.db,
      Number(req.params.id),
    );
    if (!product) {
      reply.code(404);
      return { message: "Product not found" };
    }
    return product;
  },

  async create(req) {
    return ProductService.create(req.server.db, req.body);
  },

  async update(req, reply) {
    const product = await ProductService.update(
      req.server.db,
      Number(req.params.id),
      req.body,
    );
    if (!product) {
      reply.code(404);
      return { message: "Product not found" };
    }
    return product;
  },

  async remove(req, reply) {
    const deleted = await ProductService.remove(
      req.server.db,
      Number(req.params.id),
    );
    if (!deleted) {
      reply.code(404);
      return { message: "Product not found" };
    }
    return { message: "Deleted" };
  },
};
