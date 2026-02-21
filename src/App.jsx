import React, { useState } from "react";
import ProductList from "./components/ProductList";
import { Container, Button } from "@mui/material";

export default function App() {

  const [showInStock, setShowInStock] = useState(false);

  const products = [
    { id: 1, name: "Laptop", price: 75000, inStock: true },
    { id: 2, name: "Phone", price: 30000, inStock: false },
    { id: 3, name: "Headphones", price: 5000, inStock: true },
    { id: 4, name: "Keyboard", price: 2500, inStock: false }
  ];

  const filteredProducts = showInStock
    ? products.filter(product => product.inStock)
    : products;

  return (
    <Container>
      <h1>Product Dashboard</h1>

      <Button
        variant="contained"
        onClick={() => setShowInStock(!showInStock)}
      >
        {showInStock ? "Show All Products" : "Show In Stock Only"}
      </Button>

      <ProductList products={filteredProducts} />
    </Container>
  );
}