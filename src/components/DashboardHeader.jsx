import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import AddIcon from '@mui/icons-material/Add';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import InsightsIcon from '@mui/icons-material/Insights';
import { useOrders } from '../context/useOrders';

export default function DashboardHeader({ darkMode, setDarkMode, onOpenAddOrder }) {
  const { resetData } = useOrders();

  const handleReset = () => {
    if (window.confirm('Reset all order records back to file-system defaults (orders.json)?')) {
      resetData();
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 2,
        mb: 3,
        pb: 2.5,
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      {/* Brand & Heading */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 2.5,
            backgroundColor: 'primary.main',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(79, 70, 229, 0.35)',
          }}
        >
          <InsightsIcon sx={{ fontSize: 26 }} />
        </Box>
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
            }}
          >
            OrderPulse Analytics
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            Order Management System & Operations Dashboard
          </Typography>
        </Box>
      </Box>

      {/* Action Controls */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Tooltip title="Reset to file system default data (orders.json)">
          <Button
            size="small"
            variant="outlined"
            color="inherit"
            startIcon={<RestartAltIcon />}
            onClick={handleReset}
            sx={{
              textTransform: 'none',
              fontWeight: 700,
              fontSize: '0.8rem',
              borderRadius: 2,
            }}
          >
            Reset Data
          </Button>
        </Tooltip>

        <Button
          size="medium"
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onOpenAddOrder}
          sx={{
            textTransform: 'none',
            fontWeight: 800,
            fontSize: '0.85rem',
            borderRadius: 2,
            px: 2,
            boxShadow: 2,
          }}
        >
          New Order
        </Button>

        <Tooltip title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
          <IconButton
            onClick={() => setDarkMode(!darkMode)}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              p: 1,
            }}
          >
            {darkMode ? <Brightness7Icon fontSize="small" /> : <Brightness4Icon fontSize="small" />}
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
}

