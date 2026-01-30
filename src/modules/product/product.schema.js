export const idParamSchema = {
  type: "object",
  properties: {
    id: { type: "integer", minimum: 1 },
  },
  required: ["id"],
};

const productProperties = {
  name: { type: "string", minLength: 1 },
  description: { type: "string" },
  price: { type: "number", minimum: 0 },
  stock: { type: "integer", minimum: 0 },
  category: { type: "string" },
};

export const createProductSchema = {
  type: "object",
  properties: productProperties,
  required: ["name", "price", "stock"],
  additionalProperties: false,
};

export const updateProductSchema = {
  type: "object",
  properties: productProperties,
  minProperties: 1,
  additionalProperties: false,
};
