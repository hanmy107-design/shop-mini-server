import { products, generateId } from "../data/products.js";

// GET /api/products?keyword=...&category=...
export function getAll(req, res) {
  const { keyword = "", category } = req.query;
  const kw = String(keyword).trim().toLowerCase();
  const cat = category ? String(category).trim() : "";

  const result = products.filter((product) => {
    const matchesKeyword = !kw || product.name.toLowerCase().includes(kw);
    const matchesCategory = !cat || product.category === cat;
    return matchesKeyword && matchesCategory;
  });

  res.json(result);
}

// GET /api/products/:id
export function getById(req, res) {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  res.json(product);
}

// POST /api/products
export function create(req, res) {
  const { name, price, category, stock = 0 } = req.body;

  const isValidName = typeof name === "string" && name.trim().length > 0;
  const isValidPrice = typeof price === "number" && Number.isFinite(price) && price >= 0;
  const isValidCategory = typeof category === "string" && category.trim().length > 0;
  const isValidStock = typeof stock === "number" && Number.isFinite(stock) && stock >= 0;

  if (!isValidName || !isValidPrice || !isValidCategory || !isValidStock) {
    return res
      .status(400)
      .json({ message: "Thiếu name, category hoặc price/stock không hợp lệ" });
  }

  const newProduct = {
    id: generateId(),
    name: name.trim(),
    price,
    category: category.trim(),
    stock,
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
}

// PUT /api/products/:id
export function update(req, res) {
  const id = Number(req.params.id);
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  const { name, price, category, stock = 0 } = req.body;

  const isValidName = typeof name === "string" && name.trim().length > 0;
  const isValidPrice = typeof price === "number" && Number.isFinite(price) && price >= 0;
  const isValidCategory = typeof category === "string" && category.trim().length > 0;
  const isValidStock = typeof stock === "number" && Number.isFinite(stock) && stock >= 0;

  if (!isValidName || !isValidPrice || !isValidCategory || !isValidStock) {
    return res
      .status(400)
      .json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }

  const updatedProduct = {
    id: products[index].id,
    name: name.trim(),
    price,
    category: category.trim(),
    stock,
  };

  products[index] = updatedProduct;
  res.json(updatedProduct);
}

// PATCH /api/products/:id/stock
export function updateStock(req, res) {
  const id = Number(req.params.id);
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  const { stock } = req.body;
  const isValidStock = typeof stock === "number" && Number.isFinite(stock) && stock >= 0;

  if (!isValidStock) {
    return res.status(400).json({ message: "stock phải là số không âm" });
  }

  products[index] = {
    ...products[index],
    stock,
  };

  res.json(products[index]);
}

// DELETE /api/products/:id
export function remove(req, res) {
  const id = Number(req.params.id);
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  products.splice(index, 1);
  res.status(204).end();
}

// GET /api/categories
export function getCategories(req, res) {
  const categories = [...new Set(products.map((item) => item.category))];
  res.json(categories);
}