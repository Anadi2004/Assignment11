import { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import VisibilityIcon from '@mui/icons-material/Visibility';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SyncIcon from '@mui/icons-material/Sync';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import CancelIcon from '@mui/icons-material/Cancel';
import { useOrders } from '../context/useOrders';
import StatusChip from './StatusChip';

export default function RecentOrdersTable() {
  const { filteredOrders, setSelectedOrder, updateOrderStatus } = useOrders();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(8);

  // Status update context menu
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [activeOrderId, setActiveOrderId] = useState(null);

  const handleOpenMenu = (event, orderId) => {
    event.stopPropagation();
    setMenuAnchor(event.currentTarget);
    setActiveOrderId(orderId);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
    setActiveOrderId(null);
  };

  const handleStatusSelect = (newStatus) => {
    if (activeOrderId) {
      updateOrderStatus(activeOrderId, newStatus);
    }
    handleCloseMenu();
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const safePage = page * rowsPerPage >= filteredOrders.length ? 0 : page;

  const paginatedOrders = filteredOrders.slice(
    safePage * rowsPerPage,
    safePage * rowsPerPage + rowsPerPage
  );

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden',
      }}
    >
      <CardContent sx={{ p: 2.5, pb: 1 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2,
            flexWrap: 'wrap',
            gap: 1,
          }}
        >
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
              📋 Recent Orders Management
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Showing {filteredOrders.length} records · Click any row or action icon to view details
            </Typography>
          </Box>
        </Box>
      </CardContent>

      <TableContainer>
        <Table sx={{ minWidth: 700 }} size="small" aria-label="recent orders table">
          <TableHead sx={{ backgroundColor: 'action.hover' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 800, fontSize: '0.78rem' }}>ORDER ID</TableCell>
              <TableCell sx={{ fontWeight: 800, fontSize: '0.78rem' }}>CUSTOMER</TableCell>
              <TableCell sx={{ fontWeight: 800, fontSize: '0.78rem' }}>DATE</TableCell>
              <TableCell sx={{ fontWeight: 800, fontSize: '0.78rem' }}>CATEGORY</TableCell>
              <TableCell sx={{ fontWeight: 800, fontSize: '0.78rem' }} align="center">
                ITEMS
              </TableCell>
              <TableCell sx={{ fontWeight: 800, fontSize: '0.78rem' }} align="right">
                TOTAL
              </TableCell>
              <TableCell sx={{ fontWeight: 800, fontSize: '0.78rem' }} align="center">
                STATUS
              </TableCell>
              <TableCell sx={{ fontWeight: 800, fontSize: '0.78rem' }} align="right">
                ACTIONS
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                  <Typography variant="body2">No matching orders found.</Typography>
                </TableCell>
              </TableRow>
            ) : (
              paginatedOrders.map((order) => (
                <TableRow
                  key={order.id}
                  hover
                  onClick={() => setSelectedOrder(order)}
                  sx={{
                    cursor: 'pointer',
                    '&:last-child td, &:last-child th': { border: 0 },
                    transition: 'background-color 0.15s ease',
                  }}
                >
                  {/* Order ID */}
                  <TableCell component="th" scope="row">
                    <Typography variant="body2" sx={{ fontWeight: 700, color: 'primary.main', fontSize: '0.84rem' }}>
                      {order.id}
                    </Typography>
                  </TableCell>

                  {/* Customer */}
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                      <Avatar
                        src={order.customer.avatar}
                        alt={order.customer.name}
                        sx={{ width: 28, height: 28, fontSize: '0.8rem' }}
                      >
                        {order.customer.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.82rem', lineHeight: 1.2 }}>
                          {order.customer.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                          {order.customer.email}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  {/* Date */}
                  <TableCell>
                    <Typography variant="body2" sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>
                      {new Date(`${order.date}T00:00:00`).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </Typography>
                  </TableCell>

                  {/* Category */}
                  <TableCell>
                    <Chip
                      label={order.category}
                      size="small"
                      variant="outlined"
                      sx={{ fontSize: '0.72rem', fontWeight: 600, height: 22 }}
                    />
                  </TableCell>

                  {/* Items / Sales Units */}
                  <TableCell align="center">
                    <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.82rem' }}>
                      {order.salesUnits}
                    </Typography>
                  </TableCell>

                  {/* Total */}
                  <TableCell align="right">
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        color: order.status === 'Cancelled' ? 'text.secondary' : 'text.primary',
                        textDecoration: order.status === 'Cancelled' ? 'line-through' : 'none',
                      }}
                    >
                      ${Number(order.total).toFixed(2)}
                    </Typography>
                  </TableCell>

                  {/* Status Indicator */}
                  <TableCell align="center">
                    <StatusChip status={order.status} size="small" />
                  </TableCell>

                  {/* Actions */}
                  <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.5 }}>
                      <Tooltip title="View Details">
                        <IconButton
                          size="small"
                          onClick={() => setSelectedOrder(order)}
                          sx={{ color: 'text.secondary' }}
                        >
                          <VisibilityIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Update Status">
                        <IconButton
                          size="small"
                          onClick={(e) => handleOpenMenu(e, order.id)}
                          sx={{ color: 'text.secondary' }}
                        >
                          <MoreVertIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <TablePagination
        rowsPerPageOptions={[5, 8, 15, 25]}
        component="div"
        count={filteredOrders.length}
        rowsPerPage={rowsPerPage}
        page={safePage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{ borderTop: '1px solid', borderColor: 'divider' }}
      />

      {/* Quick Status Update Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleCloseMenu}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem onClick={() => handleStatusSelect('Completed')}>
          <ListItemIcon>
            <CheckCircleIcon fontSize="small" sx={{ color: '#16a34a' }} />
          </ListItemIcon>
          <ListItemText primary="Mark as Completed" />
        </MenuItem>

        <MenuItem onClick={() => handleStatusSelect('Processing')}>
          <ListItemIcon>
            <SyncIcon fontSize="small" sx={{ color: '#2563eb' }} />
          </ListItemIcon>
          <ListItemText primary="Mark as Processing" />
        </MenuItem>

        <MenuItem onClick={() => handleStatusSelect('Pending')}>
          <ListItemIcon>
            <HourglassEmptyIcon fontSize="small" sx={{ color: '#d97706' }} />
          </ListItemIcon>
          <ListItemText primary="Mark as Pending" />
        </MenuItem>

        <MenuItem onClick={() => handleStatusSelect('Cancelled')}>
          <ListItemIcon>
            <CancelIcon fontSize="small" sx={{ color: '#dc2626' }} />
          </ListItemIcon>
          <ListItemText primary="Mark as Cancelled" />
        </MenuItem>
      </Menu>
    </Card>
  );
}

