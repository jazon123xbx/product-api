const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "product_api"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL database");
  }
});

// Get all products
app.get("/api/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }

    res.json(result);
  });
});

// Add product
app.post("/api/products", (req, res) => {
  const { product, price } = req.body;

  db.query(
    "INSERT INTO products (product, price) VALUES (?, ?)",
    [product, price],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err });
      }

      res.json({
        message: "Product added successfully",
        id: result.insertId
      });
    }
  );
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});