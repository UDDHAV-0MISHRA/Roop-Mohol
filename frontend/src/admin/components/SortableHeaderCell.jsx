import React from 'react';
import { TableCell, Box, Typography, IconButton, Tooltip } from '@mui/material';

/**
 * User-friendly A-Z sort icon with downward arrow and letters A at top, Z at bottom
 */
export const SortAZIcon = ({ size = 16, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: 'block' }}
    {...props}
  >
    {/* Downward direction arrow */}
    <path d="M4.5 5v14" />
    <path d="M2 16.5l2.5 2.5 2.5-2.5" />
    {/* Letter A (top right) */}
    <path d="M12.5 10.5l3-7 3 7" />
    <path d="M13.5 8.5h4" />
    {/* Letter Z (bottom right) */}
    <path d="M13 14.5h6l-6 5.5h6" />
  </svg>
);

/**
 * User-friendly Z-A sort icon with downward arrow and letters Z at top, A at bottom
 */
export const SortZAIcon = ({ size = 16, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: 'block' }}
    {...props}
  >
    {/* Downward direction arrow */}
    <path d="M4.5 5v14" />
    <path d="M2 16.5l2.5 2.5 2.5-2.5" />
    {/* Letter Z (top right) */}
    <path d="M13 4h6l-6 5.5h6" />
    {/* Letter A (bottom right) */}
    <path d="M12.5 20.5l3-7 3 7" />
    <path d="M13.5 18.5h4" />
  </svg>
);

/**
 * SortableHeaderCell provides clean, icon-only A-Z / Z-A column sorting on the right side of the table header.
 * Respective title tooltips ("Sort A-Z", "Sort Z-A", etc.) are displayed when hovering over the icons.
 *
 * @param {string} label - Display label for the column header
 * @param {string} field - Field key used for sorting
 * @param {object} currentSort - Current sorting state { field: string, direction: 'asc' | 'desc' | null }
 * @param {function} onSort - Callback invoked as (field, 'asc' | 'desc')
 * @param {string} align - 'left' | 'right' | 'center'
 * @param {string} type - 'text' | 'number' | 'date' (for tooltips)
 */
export const SortableHeaderCell = ({
  label,
  field,
  currentSort,
  onSort,
  align = 'left',
  type = 'text',
  sx = {},
  ...props
}) => {
  const isCurrentField = currentSort?.field === field;
  const direction = isCurrentField ? currentSort?.direction : null;

  const handleAsc = (e) => {
    e?.stopPropagation();
    onSort(field, 'asc');
  };

  const handleDesc = (e) => {
    e?.stopPropagation();
    onSort(field, 'desc');
  };

  const handleToggle = () => {
    if (direction === 'asc') {
      onSort(field, 'desc');
    } else {
      onSort(field, 'asc');
    }
  };

  const ascTooltip =
    type === 'number'
      ? 'Sort Low to High (A-Z)'
      : type === 'date'
      ? 'Sort Oldest to Newest (A-Z)'
      : 'Sort A-Z';

  const descTooltip =
    type === 'number'
      ? 'Sort High to Low (Z-A)'
      : type === 'date'
      ? 'Sort Newest to Oldest (Z-A)'
      : 'Sort Z-A';

  return (
    <TableCell
      align={align}
      sx={{
        fontWeight: 700,
        userSelect: 'none',
        py: 1.25,
        ...sx,
      }}
      {...props}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: align === 'right' ? 'flex-end' : align === 'center' ? 'center' : 'space-between',
          gap: 1,
          width: '100%',
        }}
      >
        {/* Header Label - Clickable to toggle sort */}
        <Typography
          variant="caption"
          onClick={handleToggle}
          sx={{
            fontWeight: 700,
            fontSize: '0.8125rem',
            letterSpacing: '0.02em',
            color: isCurrentField ? 'primary.main' : 'inherit',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            '&:hover': {
              color: 'primary.main',
            },
          }}
        >
          {label}
        </Typography>

        {/* User-Friendly A-Z / Z-A Sort Icons on the Right */}
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            backgroundColor: (theme) =>
              theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
            borderRadius: '6px',
            p: '2px',
            gap: '2px',
            flexShrink: 0,
          }}
        >
          <Tooltip title={ascTooltip} arrow enterDelay={100} placement="top">
            <IconButton
              size="small"
              onClick={handleAsc}
              title={ascTooltip}
              aria-label={ascTooltip}
              sx={{
                p: '3px',
                width: 24,
                height: 24,
                borderRadius: '4px',
                color: direction === 'asc' ? '#FFFFFF' : 'text.secondary',
                backgroundColor: direction === 'asc' ? 'primary.main' : 'transparent',
                '&:hover': {
                  color: direction === 'asc' ? '#FFFFFF' : 'primary.main',
                  backgroundColor: direction === 'asc' ? 'primary.dark' : 'rgba(184, 107, 96, 0.15)',
                },
                transition: 'all 0.15s ease',
              }}
            >
              <SortAZIcon size={16} />
            </IconButton>
          </Tooltip>

          <Tooltip title={descTooltip} arrow enterDelay={100} placement="top">
            <IconButton
              size="small"
              onClick={handleDesc}
              title={descTooltip}
              aria-label={descTooltip}
              sx={{
                p: '3px',
                width: 24,
                height: 24,
                borderRadius: '4px',
                color: direction === 'desc' ? '#FFFFFF' : 'text.secondary',
                backgroundColor: direction === 'desc' ? 'primary.main' : 'transparent',
                '&:hover': {
                  color: direction === 'desc' ? '#FFFFFF' : 'primary.main',
                  backgroundColor: direction === 'desc' ? 'primary.dark' : 'rgba(184, 107, 96, 0.15)',
                },
                transition: 'all 0.15s ease',
              }}
            >
              <SortZAIcon size={16} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    </TableCell>
  );
};

