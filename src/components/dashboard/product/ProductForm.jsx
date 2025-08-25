import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Box,
  MenuItem,
  Typography,
} from "@mui/material";

const categories = [
  "Mobile Phones",
  "Laptops",
  "Clothing",
  "Shoes",
  "Accessories",
  "Electronics",
];

const ProductForm = ({ product, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    image: "",
  });

  useEffect(() => {
    if (product) setFormData(product);
  }, [product]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 2 }}>
      <Typography variant="h6" mb={2}>
        {product ? "Edit Product" : "Add New Product"}
      </Typography>

      <TextField
        fullWidth
        name="name"
        label="Product Name"
        value={formData.name}
        onChange={handleChange}
        sx={{ mb: 2 }}
        required
      />

      <TextField
        fullWidth
        name="description"
        label="Description"
        value={formData.description}
        onChange={handleChange}
        multiline
        rows={3}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        name="price"
        label="Price (Rs)"
        type="number"
        value={formData.price}
        onChange={handleChange}
        sx={{ mb: 2 }}
        required
      />

      <TextField
        fullWidth
        name="stock"
        label="Stock Quantity"
        type="number"
        value={formData.stock}
        onChange={handleChange}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        select
        name="category"
        label="Category"
        value={formData.category}
        onChange={handleChange}
        sx={{ mb: 2 }}
      >
        {categories.map((cat, index) => (
          <MenuItem key={index} value={cat}>
            {cat}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        fullWidth
        name="image"
        label="Image URL"
        value={formData.image}
        onChange={handleChange}
        sx={{ mb: 2 }}
      />

      <Box display="flex" justifyContent="flex-end">
        <Button type="submit" variant="contained" sx={{ mr: 1 }}>
          Save
        </Button>
        <Button onClick={onClose} color="secondary">
          Cancel
        </Button>
      </Box>
    </Box>
  );
};

export default ProductForm;
