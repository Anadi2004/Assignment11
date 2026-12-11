import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import { useOrders } from '../context/useOrders';
import { STATUS_CONFIG } from '../utils/constants';

function CustomPieTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const data = payload[0];
    const config = STATUS_CONFIG[data.name] || {};
    return (
      <Box
        sx={{
          backgroundColor: 'background.paper',
          p: 1.5,
          borderRadius: 2,
          boxShadow: 4,
          border: '1px solid',
          borderColor: 'divider',
          fontSize: '0.85rem',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <Box
            sx={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              backgroundColor: config.color || '#666',
            }}
          />
          <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
            {data.name}
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
          Count: <strong>{data.value} orders</strong>
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
          Share: <strong>{data.payload.percentage}% of total</strong>
        </Typography>
      </Box>
    );
  }
  return null;
}

export default function OrderStatusPieChart() {
  const { statusDistribution, filteredOrders } = useOrders();

  const totalFiltered = filteredOrders.length;
  const hasData = statusDistribution.some((d) => d.value > 0);

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ mb: 1 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, letterSpacing: '-0.01em' }}>
            🍩 Order Status Distribution
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Breakdown across all lifecycle stages
          </Typography>
        </Box>

        {!hasData ? (
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 280,
              color: 'text.secondary',
            }}
          >
            <Typography variant="body2">No orders match the current filter</Typography>
          </Box>
        ) : (
          <Box sx={{ width: '100%', height: 320, position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="48%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {statusDistribution.map((entry) => (
                    <Cell
                      key={`cell-${entry.name}`}
                      fill={STATUS_CONFIG[entry.name]?.color || '#999'}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  iconSize={9}
                  wrapperStyle={{ fontSize: '0.78rem', paddingTop: '10px' }}
                  formatter={(val, entry) => (
                    <span style={{ fontWeight: 600, color: '#666' }}>
                      {val} ({entry?.payload?.percentage ?? 0}%)
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Donut Center Count */}
            <Box
              sx={{
                position: 'absolute',
                top: '44%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                pointerEvents: 'none',
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 800, lineHeight: 1 }}>
                {totalFiltered}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.7rem' }}>
                Orders
              </Typography>
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

