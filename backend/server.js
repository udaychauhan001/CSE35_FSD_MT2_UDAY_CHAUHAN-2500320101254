const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const PORT = 5000;
const USD_TO_INR = 93;

const convertToInr = (product) => ({
  ...product,
  price: Number((product.price * USD_TO_INR).toFixed(2)),
});

app.use(cors());
app.use(express.json());

let cart = [];

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Shopping cart API running" });
});

app.get("/products", async (req, res) => {
  try {
    const response = await axios.get("https://dummyjson.com/products");
    res.json(response.data.products.map(convertToInr));
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

app.get("/products/search", async (req, res) => {
  try {
    const q = req.query.q || "";
    const response = await axios.get(
      `https://dummyjson.com/products/search?q=${encodeURIComponent(q)}`
    );
    res.json(response.data.products.map(convertToInr));
  } catch (error) {
    res.status(500).json({ message: "Failed to search products" });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const response = await axios.get(
      `https://dummyjson.com/products/${req.params.id}`
    );
    res.json(convertToInr(response.data));
  } catch (error) {
    res.status(404).json({ message: "Product not found" });
  }
});

app.get("/cart/summary", (req, res) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = Number(
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
  );
  res.json({ totalItems, totalPrice });
});

app.get("/cart", (req, res) => {
  res.json(cart);
});

app.post("/cart", async (req, res) => {
  try {
    let { id, title, price, thumbnail, quantity = 1 } = req.body;
    const productId = Number(id);

    if (!productId) {
      return res.status(400).json({ message: "Product id is required" });
    }

    if (!title || price === undefined || price === null) {
      const response = await axios.get(
        `https://dummyjson.com/products/${productId}`
      );
      const product = convertToInr(response.data);
      title = title || product.title;
      price = price !== undefined && price !== null ? Number(price) : product.price;
      thumbnail = thumbnail || product.thumbnail;
    }

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.quantity += Number(quantity) || 1;
    } else {
      cart.push({
        id: productId,
        title,
        price: Number(price),
        thumbnail: thumbnail || "",
        quantity: Number(quantity) || 1,
      });
    }

    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({ message: "Failed to add item to cart" });
  }
});

app.put("/cart/:id", (req, res) => {
  const id = Number(req.params.id);
  const quantity = Number(req.body.quantity);
  const index = cart.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Item not found in cart" });
  }

  if (quantity <= 0) {
    cart.splice(index, 1);
  } else {
    cart[index].quantity = quantity;
  }

  res.json(cart);
});

app.delete("/cart/:id", (req, res) => {
  const id = Number(req.params.id);
  cart = cart.filter((item) => item.id !== id);
  res.json(cart);
});

app.delete(["/cart", "/cart/"], (req, res) => {
  cart = [];
  res.json(cart);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
