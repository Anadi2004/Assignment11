import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { useOrders } from '../context/useOrders';
import { CATEGORIES, STATUS_OPTIONS } from '../utils/constants';

export default function FilterBar() {
  const { filters, updateFilters, resetFilters, filteredOrders, orders } = useOrders();

  const handleDatePreset = (days) => {
    const today = new Date().toISOString().slice(0, 10);
    if (days === 0) {
      updateFilters({ startDate: '', endDate: '' });
      return;
    }
    const d = new Date();
    d.setDate(d.getDate() - days);
    updateFilters({ startDate: d.toISOString().slice(0, 10), endDate: today });
  };

  const isFiltered =
    filters.startDate ||
    filters.endDate ||
    filters.category !== 'All' ||
    filters.status !== 'All' ||
    filters.searchTerm;

  return (
    <Card
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'background.paper',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
          flexWrap: 'wrap',
          gap: 1.5,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Filter Orders
          </Typography>
          <Chip
            label={`Showing ${filteredOrders.length} of ${orders.length}`}
            size="small"
            color="primary"
            variant="outlined"
            sx={{ fontWeight: 700, fontSize: '0.75rem' }}
          />
        </Box>

        {/* Date presets */}
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Button
            size="small"
            variant="text"
            onClick={() => handleDatePreset(0)}
            sx={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'none' }}
          >
            All Dates
          </Button>
          <Button
            size="small"
            variant="text"
            onClick={() => handleDatePreset(7)}
            sx={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'none' }}
          >
            Last 7 Days
          </Button>
          <Button
            size="small"
            variant="text"
            onClick={() => handleDatePreset(30)}
            sx={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'none' }}
          >
            Last 30 Days
          </Button>
        </Stack>
      </Box>

      <Grid container spacing={2} sx={{ alignItems: 'center' }}>
        {/* Search */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField
            fullWidth
            size="small"
            label="Search Orders"
            placeholder="Order ID, Customer..."
            value={filters.searchTerm}
            onChange={(e) => updateFilters({ searchTerm: e.target.value })}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Grid>

        {/* Start Date */}
        <Grid size={{ xs: 6, sm: 3, md: 2 }}>
          <TextField
            fullWidth
            size="small"
            type="date"
            label="Start Date"
            slotProps={{ inputLabel: { shrink: true } }}
            value={filters.startDate}
            onChange={(e) => updateFilters({ startDate: e.target.value })}
          />
        </Grid>

        {/* End Date */}
        <Grid size={{ xs: 6, sm: 3, md: 2 }}>
          <TextField
            fullWidth
            size="small"
            type="date"
            label="End Date"
            slotProps={{ inputLabel: { shrink: true } }}
            value={filters.endDate}
            onChange={(e) => updateFilters({ endDate: e.target.value })}
          />
        </Grid>

        {/* Category */}
        <Grid size={{ xs: 6, sm: 4, md: 2 }}>
          <TextField
            fullWidth
            select
            size="small"
            label="Category"
            value={filters.category}
            onChange={(e) => updateFilters({ category: e.target.value })}
          >
            {CATEGORIES.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        {/* Status */}
        <Grid size={{ xs: 6, sm: 4, md: 2 }}>
          <TextField
            fullWidth
            select
            size="small"
            label="Order Status"
            value={filters.status}
            onChange={(e) => updateFilters({ status: e.target.value })}
          >
            {STATUS_OPTIONS.map((st) => (
              <MenuItem key={st} value={st}>
                {st}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        {/* Reset */}
        <Grid size={{ xs: 12, sm: 4, md: 1 }}>
          <Button
            fullWidth
            size="medium"
            variant="outlined"
            color="secondary"
            onClick={resetFilters}
            disabled={!isFiltered}
            startIcon={<FilterAltOffIcon />}
            sx={{
              height: 40,
              textTransform: 'none',
              fontWeight: 700,
              fontSize: '0.8rem',
            }}
          >
            Reset
          </Button>
        </Grid>
      </Grid>
    </Card>
  );
}

