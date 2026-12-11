import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import { useOrders } from '../context/useOrders';

export default function MetricWidgets() {
  const { metrics, filteredOrders } = useOrders();

  const completedCount = filteredOrders.filter((o) => o.status === 'Completed').length;
  const completionRate =
    metrics.orders > 0 ? ((completedCount / metrics.orders) * 100).toFixed(0) : 0;

  const cards = [
    {
      title: 'Total Revenue',
      value: `$${metrics.revenue.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      subtitle: `Avg. Order: $${metrics.avgOrderValue.toFixed(2)}`,
      icon: <AttachMoneyIcon sx={{ fontSize: 28 }} />,
      color: '#10b981',
      bgLight: 'rgba(16, 185, 129, 0.1)',
      borderAccent: '#10b981',
    },
    {
      title: 'Total Sales Volume',
      value: `${metrics.sales.toLocaleString()} units`,
      subtitle: 'Products sold in selected period',
      icon: <TrendingUpIcon sx={{ fontSize: 28 }} />,
      color: '#6366f1',
      bgLight: 'rgba(99, 102, 241, 0.1)',
      borderAccent: '#6366f1',
    },
    {
      title: 'Total Orders',
      value: `${metrics.orders} orders`,
      subtitle: `${completionRate}% completed successfully`,
      icon: <ShoppingBagIcon sx={{ fontSize: 28 }} />,
      color: '#0ea5e9',
      bgLight: 'rgba(14, 165, 233, 0.1)',
      borderAccent: '#0ea5e9',
    },
    {
      title: 'Active Customers',
      value: `${metrics.customers} buyers`,
      subtitle: 'Unique customer accounts',
      icon: <PeopleAltIcon sx={{ fontSize: 28 }} />,
      color: '#f59e0b',
      bgLight: 'rgba(245, 158, 11, 0.1)',
      borderAccent: '#f59e0b',
    },
  ];

  return (
    <Grid container spacing={2.5}>
      {cards.map((card) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={card.title}>
          <Card
            elevation={0}
            sx={{
              height: '100%',
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              position: 'relative',
              overflow: 'hidden',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              '&:hover': {
                transform: 'translateY(-3px)',
                boxShadow: 3,
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                backgroundColor: card.borderAccent,
              },
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  mb: 1.5,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'text.secondary',
                  }}
                >
                  {card.title}
                </Typography>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: card.bgLight,
                    color: card.color,
                  }}
                >
                  {card.icon}
                </Box>
              </Box>

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: 'text.primary',
                  mb: 0.5,
                }}
              >
                {card.value}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.78rem',
                  fontWeight: 500,
                }}
              >
                {card.subtitle}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

