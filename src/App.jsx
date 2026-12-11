import { useState, useMemo } from 'react';
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { OrderProvider } from './context/OrderContext';
import DashboardHeader from './components/DashboardHeader';
import MetricWidgets from './components/MetricWidgets';
import FilterBar from './components/FilterBar';
import RevenueSalesTrendChart from './components/RevenueSalesTrendChart';
import OrderStatusPieChart from './components/OrderStatusPieChart';
import RecentOrdersTable from './components/RecentOrdersTable';
import { OrderDetailsDialog, AddOrderDialog } from './components/OrderDialogs';

function DashboardContent() {
  const [darkMode, setDarkMode] = useState(false);
  const [isAddOrderOpen, setIsAddOrderOpen] = useState(false);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
          primary: {
            main: '#4f46e5',
            light: '#6366f1',
            dark: '#4338ca',
          },
          secondary: {
            main: '#64748b',
          },
          background: {
            default: darkMode ? '#0f172a' : '#f8fafc',
            paper: darkMode ? '#1e293b' : '#ffffff',
          },
          text: {
            primary: darkMode ? '#f8fafc' : '#0f172a',
            secondary: darkMode ? '#94a3b8' : '#64748b',
          },
          divider: darkMode ? '#334155' : '#e2e8f0',
        },
        typography: {
          fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, sans-serif',
        },
        shape: {
          borderRadius: 12,
        },
      }),
    [darkMode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          backgroundColor: 'background.default',
          py: 3.5,
          transition: 'background-color 0.25s ease',
        }}
      >
        <Container maxWidth="xl">
          {/* Header */}
          <DashboardHeader
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            onOpenAddOrder={() => setIsAddOrderOpen(true)}
          />

          {/* Main Dashboard Layout */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* KPI Summary Widgets: Revenue, Sales, Orders, Customers */}
            <MetricWidgets />

            {/* Filter Bar: Date Range, Category, Status, Search */}
            <FilterBar />

            {/* Graphic Charts Row: Line Chart + Pie Chart */}
            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, md: 8 }}>
                <RevenueSalesTrendChart />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <OrderStatusPieChart />
              </Grid>
            </Grid>

            {/* Recent Orders Widget / Table */}
            <RecentOrdersTable />
          </Box>

          {/* Modals & Dialogs */}
          <OrderDetailsDialog />
          <AddOrderDialog open={isAddOrderOpen} onClose={() => setIsAddOrderOpen(false)} />

          {/* Footer */}
          <Box
            sx={{
              mt: 6,
              pt: 3,
              borderTop: '1px solid',
              borderColor: 'divider',
              textAlign: 'center',
            }}
          >
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              Assignment 11: React Dashboard · Order Management System
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block' }}>
              Built with Material UI & Recharts · File system dataset persistence (<code>orders.json</code>)
            </Typography>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <OrderProvider>
      <DashboardContent />
    </OrderProvider>
  );
}
