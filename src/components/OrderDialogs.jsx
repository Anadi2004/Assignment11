import { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { useOrders } from '../context/useOrders';
import StatusChip from './StatusChip';
import { CATEGORIES } from '../utils/constants';

export function OrderDetailsDialog() {
  const { selectedOrder, setSelectedOrder, updateOrderStatus, deleteOrder } = useOrders();

  if (!selectedOrder) return null;

  const handleStatusChange = (newStatus) => {
    updateOrderStatus(selectedOrder.id, newStatus);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete order ${selectedOrder.id}?`)) {
      deleteOrder(selectedOrder.id);
    }
  };

  return (
    <Dialog
      open={Boolean(selectedOrder)}
      onClose={() => setSelectedOrder(null)}
      maxWidth="sm"
      fullWidth
      slotProps={{ paper: { sx: { borderRadius: 3, p: 1 } } }}
    >
      <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            Order {selectedOrder.id}
          </Typography>
          <StatusChip status={selectedOrder.status} />
        </Box>
        <IconButton onClick={() => setSelectedOrder(null)} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ py: 2.5 }}>
        {/* Customer Profile Row */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Avatar
            src={selectedOrder.customer.avatar}
            alt={selectedOrder.customer.name}
            sx={{ width: 52, height: 52 }}
          >
            {selectedOrder.customer.name.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
              {selectedOrder.customer.name}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {selectedOrder.customer.email}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 2.5 }} />

        {/* Order Meta Grid */}
        <Grid container spacing={2}>
          <Grid size={{ xs: 6 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontWeight: 700 }}>
              Date Placed
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {selectedOrder.date}
            </Typography>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontWeight: 700 }}>
              Category
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {selectedOrder.category}
            </Typography>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontWeight: 700 }}>
              Sales Units / Items
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {selectedOrder.salesUnits} items ({selectedOrder.items} packages)
            </Typography>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontWeight: 700 }}>
              Payment Method
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {selectedOrder.paymentMethod || 'Credit Card'}
            </Typography>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                p: 2,
                mt: 1,
                borderRadius: 2,
                backgroundColor: 'action.hover',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Total Order Value:
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 900, color: 'primary.main' }}>
                ${Number(selectedOrder.total).toFixed(2)}
              </Typography>
            </Box>
          </Grid>

          {/* Quick status update buttons */}
          <Grid size={{ xs: 12 }} sx={{ mt: 1 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontWeight: 700, display: 'block', mb: 1 }}>
              Quick Change Status:
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {['Completed', 'Processing', 'Pending', 'Cancelled'].map((st) => (
                <Button
                  key={st}
                  size="small"
                  variant={selectedOrder.status === st ? 'contained' : 'outlined'}
                  color={
                    st === 'Completed'
                      ? 'success'
                      : st === 'Processing'
                      ? 'primary'
                      : st === 'Pending'
                      ? 'warning'
                      : 'error'
                  }
                  onClick={() => handleStatusChange(st)}
                  sx={{ textTransform: 'none', fontWeight: 700, fontSize: '0.78rem' }}
                >
                  {st}
                </Button>
              ))}
            </Box>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 2, py: 1.5, justifyContent: 'space-between' }}>
        <Button color="error" onClick={handleDelete} sx={{ textTransform: 'none', fontWeight: 600 }}>
          Delete Order
        </Button>
        <Button variant="contained" onClick={() => setSelectedOrder(null)} sx={{ textTransform: 'none', fontWeight: 700 }}>
          Done
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export function AddOrderDialog({ open, onClose }) {
  const { addOrder } = useOrders();

  const [form, setForm] = useState({
    name: '',
    email: '',
    category: 'Electronics',
    salesUnits: 1,
    total: '',
    status: 'Processing',
    paymentMethod: 'Credit Card',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.total) return;

    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: {
        name: form.name.trim(),
        email: form.email.trim() || `${form.name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(form.name)}`,
      },
      date: new Date().toISOString().slice(0, 10),
      category: form.category,
      items: Number(form.salesUnits) || 1,
      total: parseFloat(form.total) || 0,
      salesUnits: Number(form.salesUnits) || 1,
      status: form.status,
      paymentMethod: form.paymentMethod,
    };

    addOrder(newOrder);
    setForm({
      name: '',
      email: '',
      category: 'Electronics',
      salesUnits: 1,
      total: '',
      status: 'Processing',
      paymentMethod: 'Credit Card',
    });
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{ paper: { sx: { borderRadius: 3, p: 1 } } }}
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ m: 0, p: 2, fontWeight: 800 }}>➕ Record New Order</DialogTitle>

        <DialogContent dividers sx={{ py: 2.5 }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                required
                size="small"
                label="Customer Name"
                placeholder="e.g. Maya Patel"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="Customer Email"
                placeholder="maya@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                select
                size="small"
                label="Category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                select
                size="small"
                label="Initial Status"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <MenuItem value="Completed">Completed</MenuItem>
                <MenuItem value="Processing">Processing</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Cancelled">Cancelled</MenuItem>
              </TextField>
            </Grid>

            <Grid size={{ xs: 6 }}>
              <TextField
                fullWidth
                required
                type="number"
                size="small"
                label="Sales Units"
                slotProps={{ htmlInput: { min: 1 } }}
                value={form.salesUnits}
                onChange={(e) => setForm({ ...form, salesUnits: e.target.value })}
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
              <TextField
                fullWidth
                required
                type="number"
                size="small"
                label="Total Amount ($)"
                slotProps={{ htmlInput: { step: '0.01', min: 0 } }}
                placeholder="0.00"
                value={form.total}
                onChange={(e) => setForm({ ...form, total: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose} sx={{ textTransform: 'none', fontWeight: 600 }}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" sx={{ textTransform: 'none', fontWeight: 700 }}>
            Create Order
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

