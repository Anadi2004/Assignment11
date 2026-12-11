import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { STATUS_CONFIG } from '../utils/constants';

export default function StatusChip({ status, size = 'medium' }) {
  const config = STATUS_CONFIG[status] || {
    label: status,
    color: '#6b7280',
    bgColor: '#f3f4f6',
    borderColor: '#d1d5db',
    textColor: '#374151',
    dotColor: '#6b7280',
  };

  const isSmall = size === 'small';

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: isSmall ? 0.6 : 0.8,
        px: isSmall ? 1 : 1.4,
        py: isSmall ? 0.3 : 0.5,
        borderRadius: '999px',
        backgroundColor: config.bgColor,
        border: `1.5px solid ${config.borderColor}`,
        color: config.textColor,
        userSelect: 'none',
        transition: 'all 0.15s ease',
      }}
    >
      {/* ● Status Dot Indicator */}
      <Box
        component="span"
        sx={{
          width: isSmall ? 7 : 9,
          height: isSmall ? 7 : 9,
          borderRadius: '50%',
          backgroundColor: config.dotColor,
          display: 'inline-block',
          boxShadow: `0 0 6px ${config.dotColor}`,
          flexShrink: 0,
        }}
      />
      <Typography
        variant="caption"
        sx={{
          fontWeight: 700,
          fontSize: isSmall ? '0.72rem' : '0.8rem',
          letterSpacing: '0.02em',
          lineHeight: 1,
        }}
      >
        {config.label}
      </Typography>
    </Box>
  );
}

