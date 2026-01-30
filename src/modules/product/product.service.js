export const ProductService = {
  async findAll(db) {
    const [rows] = await db.query("SELECT * FROM products");
    return rows;
  },

  async findById(db, id) {
    const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [id]);
    return rows[0];
  },

  async create(db, data) {
    const { name, price, stock } = data;
    const [result] = await db.query(
      "INSERT INTO products (name, price, stock) VALUES (?,?,?)",
      [name, price, stock],
    );
    return { id: result.insertId, ...data };
  },

  async update(db, id, data) {
    const { name, price, stock } = data;
    await db.query("UPDATE products SET name=?, price=?, stock=? WHERE id=?", [
      name,
      price,
      stock,
      id,
    ]);
    return this.findById(db, id);
  },

  async remove(db, id) {
    const [result] = await db.query("DELETE FROM products WHERE id=?", [id]);
    return result.affectedRows > 0;
  },
};
