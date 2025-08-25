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
  TextField,
  MenuItem,
} from "@mui/material";

const CategoryList = () => {
  const [categories, setCategories] = useState([
    { id: 1, name: "Mobile Phones", description: "Smartphones and accessories", status: "Active" },
    { id: 2, name: "Laptops", description: "All kinds of laptops", status: "Active" },
    { id: 3, name: "Headphones", description: "Wired and wireless headphones", status: "Deactive" },
  ]);

  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState({ name: "", description: "", status: "Active" });

  const handleAdd = () => {
    setSelectedCategory({ name: "", description: "", status: "Active" });
    setOpen(true);
  };

  const handleEdit = (cat) => {
    setSelectedCategory(cat);
    setOpen(true);
  };

  const handleDelete = (id) => {
    setCategories(categories.filter((c) => c.id !== id));
  };

  const handleSave = () => {
    if (selectedCategory.id) {
      // update existing
      setCategories(categories.map((c) => (c.id === selectedCategory.id ? selectedCategory : c)));
    } else {
      // new add
      setCategories([...categories, { ...selectedCategory, id: Date.now() }]);
    }
    setOpen(false);
  };

  return (
    <>
      <Button variant="contained" onClick={handleAdd} sx={{ mb: 2 }}>
        Add Category
      </Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell><b>Name</b></TableCell>
            <TableCell><b>Description</b></TableCell>
            <TableCell><b>Status</b></TableCell>
            <TableCell><b>Actions</b></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {categories.map((c) => (
            <TableRow key={c.id}>
              <TableCell>{c.name}</TableCell>
              <TableCell>{c.description}</TableCell>
              <TableCell>{c.status}</TableCell>
              <TableCell>
                <Button size="small" onClick={() => handleEdit(c)}>Edit</Button>
                <Button size="small" color="error" onClick={() => handleDelete(c.id)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <div style={{ padding: 20 }}>
          <h3>{selectedCategory.id ? "Edit Category" : "Add Category"}</h3>
          <TextField
            fullWidth
            label="Category Name"
            value={selectedCategory.name}
            onChange={(e) => setSelectedCategory({ ...selectedCategory, name: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Description"
            value={selectedCategory.description}
            onChange={(e) => setSelectedCategory({ ...selectedCategory, description: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            select
            fullWidth
            label="Status"
            value={selectedCategory.status}
            onChange={(e) => setSelectedCategory({ ...selectedCategory, status: e.target.value })}
            sx={{ mb: 2 }}
          >
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Deactive">Deactive</MenuItem>
          </TextField>
          <Button variant="contained" onClick={handleSave} sx={{ mr: 1 }}>Save</Button>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
        </div>
      </Dialog>
    </>
  );
};

export default CategoryList;
