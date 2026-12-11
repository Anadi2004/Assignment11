import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { useOrders } from '../context/useOrders';

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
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
        <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', display: 'block', mb: 0.5 }}>
          Date: {label}
        </Typography>
        {payload.map((entry) => (
          <Box key={entry.name} sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 0.3 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: entry.color }} />
            <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.8rem' }}>
              {entry.name}:{' '}
              <strong style={{ color: entry.color }}>
                {entry.name === 'Revenue' ? `$${entry.value.toLocaleString()}` : `${entry.value} units`}
              </strong>
            </Typography>
          </Box>
        ))}
      </Box>
    );
  }
  return null;
}

export default function RevenueSalesTrendChart() {
  const { trendData } = useOrders();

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
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, letterSpacing: '-0.01em' }}>
            📈 Revenue & Sales Trend
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Daily revenue ($) and units sold over time
          </Typography>
        </Box>

        {trendData.length === 0 ? (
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
            <Typography variant="body2">No trend data available for selected filters</Typography>
          </Box>
        ) : (
          <Box sx={{ width: '100%', height: 320, mt: 'auto' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150, 150, 150, 0.2)" />
                <XAxis
                  dataKey="formattedDate"
                  tick={{ fontSize: 11, fill: '#888' }}
                  axisLine={false}
                  tickLine={false}
                />
                {/* Left Y Axis for Revenue */}
                <YAxis
                  yAxisId="left"
                  tick={{ fontSize: 11, fill: '#888' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(val) => `$${val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}`}
                />
                {/* Right Y Axis for Sales Units */}
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fontSize: 11, fill: '#888' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(val) => `${val}u`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: '0.8rem', paddingTop: '10px' }}
                  formatter={(value) => <span style={{ fontWeight: 600 }}>{value}</span>}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#10b981"
                  strokeWidth={2.8}
                  dot={{ r: 3, fill: '#10b981' }}
                  activeDot={{ r: 6, fill: '#10b981' }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="sales"
                  name="Sales Volume"
                  stroke="#6366f1"
                  strokeWidth={2.8}
                  strokeDasharray="4 2"
                  dot={{ r: 3, fill: '#6366f1' }}
                  activeDot={{ r: 6, fill: '#6366f1' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

