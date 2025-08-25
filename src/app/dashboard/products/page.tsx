"use client";
import React, { useState } from "react";
import {
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Dialog,
  Avatar,
} from "@mui/material";
import ProductForm from "../../../components/dashboard/product/ProductForm";

const ProductList = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "iPhone 15 Pro",
      price: 250000,
      stock: 20,
      category: "Mobile Phones",
      description: "Latest iPhone 15 Pro with A17 Bionic chip",
      image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-max-blue-titanium",
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      price: 210000,
      stock: 15,
      category: "Mobile Phones",
      description: "Samsung flagship S24 series with AI features",
      image: "https://images.samsung.com/is/image/samsung/p6pim/levant/2401/gallery/levant-galaxy-s24-s928-485109-sm-s928bzakhme-539523357",
    },
    {
      id: 3,
      name: "MacBook Air M3",
      price: 320000,
      stock: 8,
      category: "Laptops",
      description: "Apple MacBook Air with M3 chip, lightweight and powerful",
      image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/macbook-air-m3",
    },
  ]);

  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleAdd = () => {
    setSelectedProduct(null);
    setOpen(true);
  };

  const handleEdit = (product) => {
    setSelectedProduct(product); // pura product pass ho jayega
    setOpen(true);
  };

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleSave = (product) => {
    if (product.id) {
      // agar edit ho raha hai to update karo
      setProducts(products.map((p) => (p.id === product.id ? product : p)));
    } else {
      // agar add naya product ho
      setProducts([...products, { ...product, id: Date.now() }]);
    }
    setOpen(false);
  };

  return (
    <>
      <Button variant="contained" onClick={handleAdd} sx={{ mb: 2 }}>
        Add Product
      </Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell><b>Image</b></TableCell>
            <TableCell><b>Name</b></TableCell>
            <TableCell><b>Category</b></TableCell>
            <TableCell><b>Price</b></TableCell>
            <TableCell><b>Stock</b></TableCell>
            <TableCell><b>Actions</b></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id}>
              <TableCell>
                <Avatar
                  src={p.image}
                  alt={p.name}
                  variant="rounded"
                  sx={{ width: 56, height: 56 }}
                />
              </TableCell>
              <TableCell>{p.name}</TableCell>
              <TableCell>{p.category}</TableCell>
              <TableCell>Rs. {p.price.toLocaleString()}</TableCell>
              <TableCell>{p.stock}</TableCell>
              <TableCell>
                <Button size="small" onClick={() => handleEdit(p)}>Edit</Button>
                <Button size="small" color="error" onClick={() => handleDelete(p.id)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <ProductForm
          product={selectedProduct}
          onSave={handleSave}
          onClose={() => setOpen(false)}
        />
      </Dialog>
    </>
  );
};

export default ProductList;
