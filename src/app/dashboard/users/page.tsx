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

const UsersList = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Ali Khan", email: "ali@example.com", role: "Admin", status: "Active" },
    { id: 2, name: "Sara Ahmed", email: "sara@example.com", role: "Customer", status: "Active" },
    { id: 3, name: "Bilal Hussain", email: "bilal@example.com", role: "Seller", status: "Deactive" },
  ]);

  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState({ name: "", email: "", role: "Customer", status: "Active" });

  const handleAdd = () => {
    setSelectedUser({ name: "", email: "", role: "Customer", status: "Active" });
    setOpen(true);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setOpen(true);
  };

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const handleSave = () => {
    if (selectedUser.id) {
      // update existing
      setUsers(users.map((u) => (u.id === selectedUser.id ? selectedUser : u)));
    } else {
      // add new
      setUsers([...users, { ...selectedUser, id: Date.now() }]);
    }
    setOpen(false);
  };

  return (
    <>
      <Button variant="contained" onClick={handleAdd} sx={{ mb: 2 }}>
        Add User
      </Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell><b>Name</b></TableCell>
            <TableCell><b>Email</b></TableCell>
            <TableCell><b>Role</b></TableCell>
            <TableCell><b>Status</b></TableCell>
            <TableCell><b>Actions</b></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((u) => (
            <TableRow key={u.id}>
              <TableCell>{u.name}</TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>{u.role}</TableCell>
              <TableCell>{u.status}</TableCell>
              <TableCell>
                <Button size="small" onClick={() => handleEdit(u)}>Edit</Button>
                <Button size="small" color="error" onClick={() => handleDelete(u.id)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <div style={{ padding: 20 }}>
          <h3>{selectedUser.id ? "Edit User" : "Add User"}</h3>
          <TextField
            fullWidth
            label="Full Name"
            value={selectedUser.name}
            onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={selectedUser.email}
            onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            select
            fullWidth
            label="Role"
            value={selectedUser.role}
            onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value })}
            sx={{ mb: 2 }}
          >
            <MenuItem value="Admin">Admin</MenuItem>
            <MenuItem value="Customer">Customer</MenuItem>
            <MenuItem value="Seller">Seller</MenuItem>
          </TextField>
          <TextField
            select
            fullWidth
            label="Status"
            value={selectedUser.status}
            onChange={(e) => setSelectedUser({ ...selectedUser, status: e.target.value })}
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

export default UsersList;
