import React from "react";
import "./styles/ProductCard.module.css";
import { Card, CardContent, Typography } from "@mui/material";

export default function ProductCard({ product }) {

  return (
    <Card class="styles">
      <CardContent>

        <Typography variant="h6">
          {product.name}
        </Typography>

        <Typography>
          Price: KES {product.price}
        </Typography>

        <Typography>
          Status: {product.inStock ? "In Stock" : "Out of Stock"}
        </Typography>

      </CardContent>
    </Card>
  );
}