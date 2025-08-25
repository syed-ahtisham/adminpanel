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

const OrdersList = () => {
  const [orders, setOrders] = useState([
    { id: 1, customer: "Ali Khan", product: "Laptop", quantity: 1, total: 150000, status: "Pending" },
    { id: 2, customer: "Sara Ahmed", product: "Mobile", quantity: 2, total: 90000, status: "Shipped" },
    { id: 3, customer: "Bilal Hussain", product: "Headphones", quantity: 3, total: 18000, status: "Delivered" },
  ]);

  const [open, setOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState({
    customer: "",
    product: "",
    quantity: 1,
    total: "",
    status: "Pending",
  });

  const handleAdd = () => {
    setSelectedOrder({ customer: "", product: "", quantity: 1, total: "", status: "Pending" });
    setOpen(true);
  };

  const handleEdit = (order) => {
    setSelectedOrder(order);
    setOpen(true);
  };

  const handleDelete = (id) => {
    setOrders(orders.filter((o) => o.id !== id));
  };

  const handleSave = () => {
    if (selectedOrder.id) {
      // update
      setOrders(orders.map((o) => (o.id === selectedOrder.id ? selectedOrder : o)));
    } else {
      // add new
      setOrders([...orders, { ...selectedOrder, id: Date.now() }]);
    }
    setOpen(false);
  };

  return (
    <>
      <Button variant="contained" onClick={handleAdd} sx={{ mb: 2 }}>
        Add Order
      </Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell><b>Order ID</b></TableCell>
            <TableCell><b>Customer</b></TableCell>
            <TableCell><b>Product</b></TableCell>
            <TableCell><b>Quantity</b></TableCell>
            <TableCell><b>Total Price</b></TableCell>
            <TableCell><b>Status</b></TableCell>
            <TableCell><b>Actions</b></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map((o) => (
            <TableRow key={o.id}>
              <TableCell>{o.id}</TableCell>
              <TableCell>{o.customer}</TableCell>
              <TableCell>{o.product}</TableCell>
              <TableCell>{o.quantity}</TableCell>
              <TableCell>Rs. {o.total}</TableCell>
              <TableCell>{o.status}</TableCell>
              <TableCell>
                <Button size="small" onClick={() => handleEdit(o)}>Edit</Button>
                <Button size="small" color="error" onClick={() => handleDelete(o.id)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <div style={{ padding: 20 }}>
          <h3>{selectedOrder.id ? "Edit Order" : "Add Order"}</h3>
          <TextField
            fullWidth
            label="Customer Name"
            value={selectedOrder.customer}
            onChange={(e) => setSelectedOrder({ ...selectedOrder, customer: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Product"
            value={selectedOrder.product}
            onChange={(e) => setSelectedOrder({ ...selectedOrder, product: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            type="number"
            label="Quantity"
            value={selectedOrder.quantity}
            onChange={(e) => setSelectedOrder({ ...selectedOrder, quantity: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            type="number"
            label="Total Price"
            value={selectedOrder.total}
            onChange={(e) => setSelectedOrder({ ...selectedOrder, total: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            select
            fullWidth
            label="Status"
            value={selectedOrder.status}
            onChange={(e) => setSelectedOrder({ ...selectedOrder, status: e.target.value })}
            sx={{ mb: 2 }}
          >
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Shipped">Shipped</MenuItem>
            <MenuItem value="Delivered">Delivered</MenuItem>
            <MenuItem value="Cancelled">Cancelled</MenuItem>
          </TextField>
          <Button variant="contained" onClick={handleSave} sx={{ mr: 1 }}>Save</Button>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
        </div>
      </Dialog>
    </>
  );
};

export default OrdersList;
