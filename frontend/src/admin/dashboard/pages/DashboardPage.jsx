import React, { useEffect, useState } from 'react';
import {
  Grid,
  Paper,
  Box,
  Typography,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider,
  LinearProgress,
  Avatar,
  Skeleton,
  alpha,
  useTheme,
} from '@mui/material';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import LoyaltyOutlinedIcon from '@mui/icons-material/LoyaltyOutlined';
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';
import ContactMailOutlinedIcon from '@mui/icons-material/ContactMailOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import AddIcon from '@mui/icons-material/Add';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import ViewCarouselOutlinedIcon from '@mui/icons-material/ViewCarouselOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import MarkEmailUnreadOutlinedIcon from '@mui/icons-material/MarkEmailUnreadOutlined';
import PhoneInTalkOutlinedIcon from '@mui/icons-material/PhoneInTalkOutlined';
import { Link } from 'react-router-dom';
import { Button } from '../../../components/common/Button/Button';
import { BrandLogo } from '../../../components/common/BrandLogo/BrandLogo';
import { dashboardService } from '../services/dashboardService';
import { authStorage } from '../../../services/storage/authStorage';
import { SortableHeaderCell } from '../../components/SortableHeaderCell';
import { sortTableData } from '../../utils/sortUtils';

export const DashboardPage = () => {
  const theme = useTheme();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sortState, setSortState] = useState({ field: 'createdAt', direction: 'desc' });
  const user = authStorage.getUser();

  useEffect(() => {
    dashboardService
      .getStats()
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSort = (field, direction) => {
    setSortState({ field, direction });
  };

  const totalProducts = stats?.totalProducts ?? 0;
  const activeProducts = stats?.activeProducts ?? 0;
  const lowStockProducts = stats?.lowStockProducts ?? 0;
  const activeRate = totalProducts > 0 ? Math.round((activeProducts / totalProducts) * 100) : 0;
  const healthyStock = Math.max(0, totalProducts - lowStockProducts);
  const stockHealthRate = totalProducts > 0 ? Math.round((healthyStock / totalProducts) * 100) : 100;

  const newEnq = stats?.newEnquiries ?? 0;
  const contactedEnq = stats?.contactedEnquiries ?? 0;
  const closedEnq = stats?.closedEnquiries ?? 0;
  const totalEnq = newEnq + contactedEnq + closedEnq;

  const pct = (val) => (totalEnq > 0 ? Math.round((val / totalEnq) * 100) : 0);

  const primaryColor = theme.palette.primary.main;
  const isDark = theme.palette.mode === 'dark';

  const kpis = [
    {
      title: 'Total Catalog',
      value: totalProducts,
      sub: `${activeProducts} active in store`,
      icon: <Inventory2OutlinedIcon sx={{ fontSize: 19, color: primaryColor }} />,
      accent: primaryColor,
      link: '/admin/products',
    },
    {
      title: 'Categories',
      value: stats?.totalCategories ?? 0,
      sub: 'Organized departments',
      icon: <CategoryOutlinedIcon sx={{ fontSize: 19, color: '#2563EB' }} />,
      accent: '#2563EB',
      link: '/admin/categories',
    },
    {
      title: 'Prestige Brands',
      value: stats?.totalBrands ?? 0,
      sub: 'Official partners',
      icon: <LoyaltyOutlinedIcon sx={{ fontSize: 19, color: '#D97706' }} />,
      accent: '#D97706',
      link: '/admin/brands',
    },
    {
      title: 'Collections',
      value: stats?.totalCollections ?? 0,
      sub: 'Editorial edits',
      icon: <CollectionsBookmarkOutlinedIcon sx={{ fontSize: 19, color: '#7C3AED' }} />,
      accent: '#7C3AED',
      link: '/admin/collections',
    },
    {
      title: 'New Enquiries',
      value: newEnq,
      sub: newEnq > 0 ? 'Requires follow-up' : 'All caught up',
      icon: <ContactMailOutlinedIcon sx={{ fontSize: 19, color: '#16A34A' }} />,
      accent: '#16A34A',
      badge: newEnq > 0 ? 'Action' : undefined,
      link: '/admin/enquiries',
    },
    {
      title: 'Low Stock',
      value: lowStockProducts,
      sub: 'Stock <= 10 units',
      icon: <WarningAmberOutlinedIcon sx={{ fontSize: 19, color: '#DC2626' }} />,
      accent: '#DC2626',
      badge: lowStockProducts > 0 ? 'Alert' : undefined,
      link: '/admin/products',
    },
  ];

  const enquiryPipeline = [
    {
      label: 'New',
      count: newEnq,
      percent: pct(newEnq),
      color: primaryColor,
      icon: <MarkEmailUnreadOutlinedIcon sx={{ fontSize: 15, color: primaryColor }} />,
    },
    {
      label: 'Contacted',
      count: contactedEnq,
      percent: pct(contactedEnq),
      color: '#2563EB',
      icon: <PhoneInTalkOutlinedIcon sx={{ fontSize: 15, color: '#2563EB' }} />,
    },
    {
      label: 'Closed',
      count: closedEnq,
      percent: pct(closedEnq),
      color: '#16A34A',
      icon: <CheckCircleOutlineIcon sx={{ fontSize: 15, color: '#16A34A' }} />,
    },
  ];

  const quickActions = [
    { label: 'Add Product', to: '/admin/products/create', icon: <AddIcon sx={{ fontSize: 16 }} /> },
    { label: 'Categories', to: '/admin/categories', icon: <CategoryOutlinedIcon sx={{ fontSize: 16 }} /> },
    { label: 'Collections', to: '/admin/collections', icon: <CollectionsBookmarkOutlinedIcon sx={{ fontSize: 16 }} /> },
    { label: 'Banners', to: '/admin/banners', icon: <ViewCarouselOutlinedIcon sx={{ fontSize: 16 }} /> },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
      {/* Executive Welcome Hero Card */}
      <Paper
        elevation={0}
        sx={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '18px',
          p: { xs: 2.25, sm: 3 },
          border: `1px solid ${theme.palette.divider}`,
          background: isDark
            ? 'linear-gradient(135deg, #1E1B1A 0%, #2D2220 100%)'
            : 'linear-gradient(135deg, #251E1D 0%, #3A2B28 55%, #4B3531 100%)',
          color: '#FCF7F3',
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            display: { xs: 'none', md: 'flex' },
            position: 'absolute',
            right: 28,
            top: '50%',
            transform: 'translateY(-50%)',
            opacity: 0.14,
            pointerEvents: 'none',
          }}
        >
          <BrandLogo variant="mark" markHeight={116} />
        </Box>

        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'center' },
            flexDirection: { xs: 'column', md: 'row' },
            gap: 2,
          }}
        >
          <Box>
            <Chip
              label="ROOPMOHAL • EXECUTIVE CONSOLE"
              size="small"
              sx={{
                height: 20,
                fontSize: '0.64rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                backgroundColor: 'rgba(232, 171, 163, 0.18)',
                color: '#F3D2CA',
                border: '1px solid rgba(232, 171, 163, 0.3)',
                mb: 1,
              }}
            />
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#FFFFFF', mb: 0.35 }}>
              Welcome back, {user?.fullName || 'Roopmohal Admin'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(247, 238, 232, 0.78)' }}>
              {loading
                ? 'Loading live catalog analytics...'
                : `${activeProducts} active products • ${totalEnq} total enquiries • ${lowStockProducts} low-stock alerts`}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 1.25, flexWrap: 'wrap', width: { xs: '100%', sm: 'auto' } }}>
            <Button
              component={Link}
              to="/"
              variant="outlined"
              startIcon={<StorefrontOutlinedIcon sx={{ fontSize: 16 }} />}
              tooltip="Open Customer Storefront"
              sx={{
                borderColor: 'rgba(255,255,255,0.3)',
                color: '#FCF7F3',
                '&:hover': {
                  borderColor: '#E8ABA3',
                  backgroundColor: 'rgba(255,255,255,0.08)',
                },
              }}
            >
              View Store
            </Button>
            <Button
              component={Link}
              to="/admin/products/create"
              variant="contained"
              startIcon={<AddIcon sx={{ fontSize: 16 }} />}
              tooltip="Add New Product"
              sx={{
                background: `linear-gradient(135deg, ${primaryColor} 0%, ${theme.palette.primary.dark} 100%)`,
                color: theme.palette.primary.contrastText,
                '&:hover': {
                  background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${primaryColor} 100%)`,
                },
              }}
            >
              Add Product
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Modern Compact KPI Stat Cards */}
      <Grid container spacing={1.5}>
        {kpis.map((kpi, i) => (
          <Grid item xs={6} sm={4} lg={2} key={i}>
            <Paper
              component={Link}
              to={kpi.link}
              elevation={0}
              sx={{
                position: 'relative',
                overflow: 'hidden',
                p: { xs: 1.2, sm: 1.5 },
                height: '100%',
                borderRadius: '12px',
                border: `1px solid ${theme.palette.divider}`,
                background: isDark
                  ? `linear-gradient(155deg, ${theme.palette.background.paper} 0%, ${alpha(kpi.accent, 0.08)} 100%)`
                  : `linear-gradient(155deg, #FFFFFF 0%, ${alpha(kpi.accent, 0.04)} 100%)`,
                display: 'flex',
                alignItems: 'center',
                gap: { xs: 0.9, sm: 1.25 },
                textDecoration: 'none',
                transition: 'all 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  borderColor: alpha(kpi.accent, 0.55),
                  boxShadow: isDark
                    ? '0 8px 20px rgba(0,0,0,0.4)'
                    : `0 8px 18px ${alpha(kpi.accent, 0.14)}`,
                },
              }}
            >
              <Box
                sx={{
                  width: { xs: 32, sm: 36 },
                  height: { xs: 32, sm: 36 },
                  borderRadius: '10px',
                  backgroundColor: alpha(kpi.accent, isDark ? 0.18 : 0.12),
                  border: `1px solid ${alpha(kpi.accent, 0.2)}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {kpi.icon}
              </Box>

              <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 0.5 }}>
                  <Typography
                    variant="caption"
                    noWrap
                    sx={{
                      color: 'text.secondary',
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      fontSize: '0.62rem',
                    }}
                  >
                    {kpi.title}
                  </Typography>
                  {kpi.badge && (
                    <Box
                      component="span"
                      sx={{
                        px: 0.6,
                        py: 0.1,
                        borderRadius: '6px',
                        fontSize: '0.56rem',
                        fontWeight: 700,
                        lineHeight: 1.2,
                        backgroundColor: alpha(kpi.accent, 0.14),
                        color: kpi.accent,
                        flexShrink: 0,
                      }}
                    >
                      {kpi.badge}
                    </Box>
                  )}
                </Box>

                {loading ? (
                  <Skeleton width={36} height={24} />
                ) : (
                  <Typography
                    sx={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 800,
                      fontSize: '1.25rem',
                      lineHeight: 1.2,
                      fontVariantNumeric: 'tabular-nums',
                      color: theme.palette.text.primary,
                    }}
                  >
                    {kpi.value}
                  </Typography>
                )}

                <Typography
                  variant="caption"
                  noWrap
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.68rem',
                    display: 'block',
                    lineHeight: 1.25,
                  }}
                >
                  {kpi.sub}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Analytics Row: Enquiry Pipeline + Catalog Health & Quick Shortcuts */}
      <Grid container spacing={2}>
        {/* Customer Enquiry Pipeline */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              height: '100%',
              borderRadius: '16px',
              border: `1px solid ${theme.palette.divider}`,
              backgroundColor: theme.palette.background.paper,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.75 }}>
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      Enquiry Pipeline
                    </Typography>
                    <Chip
                      label={`${totalEnq} Total`}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: '0.66rem',
                        fontWeight: 700,
                        backgroundColor: alpha(primaryColor, 0.12),
                        color: primaryColor,
                      }}
                    />
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    Live customer consultation &amp; follow-up status
                  </Typography>
                </Box>
                <Button
                  component={Link}
                  to="/admin/enquiries"
                  variant="outlined"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 15 }} />}
                  sx={{
                    borderColor: theme.palette.divider,
                    color: 'text.primary',
                    '&:hover': {
                      borderColor: primaryColor,
                      color: primaryColor,
                    },
                  }}
                >
                  Manage
                </Button>
              </Box>

              {/* Seamless 100% Segmented Pipeline Bar */}
              <Box
                sx={{
                  height: 10,
                  borderRadius: 99,
                  overflow: 'hidden',
                  display: 'flex',
                  gap: '2px',
                  backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#F1ECE8',
                  mb: 2,
                }}
              >
                {enquiryPipeline.map((seg) =>
                  seg.count > 0 ? (
                    <Box
                      key={seg.label}
                      sx={{
                        flex: seg.count,
                        backgroundColor: seg.color,
                        transition: 'flex 0.5s ease',
                      }}
                    />
                  ) : null
                )}
              </Box>

              <Grid container spacing={1.5}>
                {enquiryPipeline.map((item) => (
                  <Grid item xs={12} sm={4} key={item.label}>
                    <Box
                      component={Link}
                      to="/admin/enquiries"
                      sx={{
                        display: 'block',
                        textDecoration: 'none',
                        p: 1.5,
                        borderRadius: '12px',
                        backgroundColor: alpha(item.color, isDark ? 0.12 : 0.06),
                        border: `1px solid ${alpha(item.color, 0.22)}`,
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          borderColor: item.color,
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.75 }}>
                        <Box
                          sx={{
                            width: 26,
                            height: 26,
                            borderRadius: '8px',
                            backgroundColor: alpha(item.color, 0.14),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {item.icon}
                        </Box>
                        <Chip
                          label={`${item.percent}%`}
                          size="small"
                          sx={{
                            height: 18,
                            fontSize: '0.62rem',
                            fontWeight: 700,
                            backgroundColor: alpha(item.color, 0.14),
                            color: item.color,
                          }}
                        />
                      </Box>
                      <Typography
                        sx={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          fontWeight: 800,
                          fontSize: '1.35rem',
                          color: theme.palette.text.primary,
                          lineHeight: 1.15,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {loading ? '—' : item.count}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                        {item.label}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Paper>
        </Grid>

        {/* Catalog Health & Quick Shortcuts */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              height: '100%',
              borderRadius: '16px',
              border: `1px solid ${theme.palette.divider}`,
              backgroundColor: theme.palette.background.paper,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.25 }}>
                Catalog Health &amp; Quick Shortcuts
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                Live storefront visibility and inventory readiness
              </Typography>

              {/* Active Catalog Bar */}
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: '12px',
                  backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#FAF8F7',
                  border: `1px solid ${theme.palette.divider}`,
                  mb: 1.5,
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    Active Storefront Products
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: primaryColor, fontVariantNumeric: 'tabular-nums' }}>
                    {activeProducts} / {totalProducts} ({activeRate}%)
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={activeRate}
                  sx={{
                    height: 8,
                    borderRadius: 99,
                    backgroundColor: alpha(primaryColor, 0.14),
                    '& .MuiLinearProgress-bar': {
                      borderRadius: 99,
                      backgroundColor: primaryColor,
                    },
                  }}
                />
              </Box>

              {/* Stock Health Bar */}
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: '12px',
                  backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#FAF8F7',
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    Healthy Inventory (&gt; 10 units)
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#16A34A', fontVariantNumeric: 'tabular-nums' }}>
                    {healthyStock} / {totalProducts} ({stockHealthRate}%)
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={stockHealthRate}
                  sx={{
                    height: 8,
                    borderRadius: 99,
                    backgroundColor: alpha('#16A34A', 0.14),
                    '& .MuiLinearProgress-bar': {
                      borderRadius: 99,
                      backgroundColor: '#16A34A',
                    },
                  }}
                />
              </Box>
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' }, gap: 1 }}>
              {quickActions.map((act) => (
                <Button
                  key={act.to}
                  component={Link}
                  to={act.to}
                  variant="outlined"
                  startIcon={act.icon}
                  sx={{
                    width: '100%',
                    px: 1.25,
                    borderColor: theme.palette.divider,
                    color: 'text.primary',
                    whiteSpace: 'nowrap',
                    '&:hover': {
                      borderColor: primaryColor,
                      color: primaryColor,
                      backgroundColor: alpha(primaryColor, 0.06),
                    },
                  }}
                >
                  {act.label}
                </Button>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Recent Enquiries Feed */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: '16px',
          border: `1px solid ${theme.palette.divider}`,
          backgroundColor: theme.palette.background.paper,
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5, flexWrap: 'wrap', gap: 1 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              Recent Customer Inquiries
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Latest WhatsApp &amp; storefront enquiries
            </Typography>
          </Box>
          <Button
            component={Link}
            to="/admin/enquiries"
            variant="outlined"
            endIcon={<ArrowForwardIcon sx={{ fontSize: 15 }} />}
            tooltip="View All Customer Enquiries"
          >
            View All Enquiries
          </Button>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {loading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {[1, 2, 3].map((row) => (
              <Skeleton key={row} height={44} sx={{ borderRadius: 2 }} />
            ))}
          </Box>
        ) : stats?.recentEnquiries && stats.recentEnquiries.length > 0 ? (
          <TableContainer>
            <Table size="small">
              <TableHead
                sx={{
                  backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : (theme.palette.subtle || '#FAF7F5'),
                }}
              >
                <TableRow>
                  <SortableHeaderCell
                    label="Customer"
                    field="customerName"
                    currentSort={sortState}
                    onSort={handleSort}
                  />
                  <SortableHeaderCell
                    label="Contact"
                    field="phone"
                    currentSort={sortState}
                    onSort={handleSort}
                  />
                  <SortableHeaderCell
                    label="Product & Message"
                    field="productName"
                    currentSort={sortState}
                    onSort={handleSort}
                  />
                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  <SortableHeaderCell
                    label="Date"
                    field="createdAt"
                    type="date"
                    currentSort={sortState}
                    onSort={handleSort}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {sortTableData(stats.recentEnquiries, sortState.field, sortState.direction).map((enq) => {
                  const initials = (enq.customerName || 'C')
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase();

                  const cleanPhone = (enq.phone || '').replace(/[^0-9]/g, '');

                  return (
                    <TableRow key={enq.id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                          <Avatar
                            sx={{
                              width: 30,
                              height: 30,
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              backgroundColor: alpha(primaryColor, 0.14),
                              color: primaryColor,
                            }}
                          >
                            {initials}
                          </Avatar>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {enq.customerName}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {enq.phone}
                            </Typography>
                            {enq.email && (
                              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                                {enq.email}
                              </Typography>
                            )}
                          </Box>
                          {cleanPhone && (
                            <Box
                              component="a"
                              href={`https://wa.me/${cleanPhone}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Chat with ${enq.customerName} on WhatsApp`}
                              sx={{
                                color: '#25D366',
                                display: 'inline-flex',
                                '&:hover': { opacity: 0.8 },
                              }}
                            >
                              <WhatsAppIcon sx={{ fontSize: 16 }} />
                            </Box>
                          )}
                        </Box>
                      </TableCell>
                      <TableCell sx={{ maxWidth: 280 }}>
                        {enq.productName ? (
                          <Typography variant="body2" sx={{ color: primaryColor, fontWeight: 600 }}>
                            {enq.productName}
                          </Typography>
                        ) : (
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                            General Inquiry
                          </Typography>
                        )}
                        {enq.message && (
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                              display: '-webkit-box',
                              WebkitLineClamp: 1,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }}
                          >
                            {enq.message}
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={enq.status}
                          size="small"
                          sx={{
                            fontWeight: 700,
                            fontSize: '0.65rem',
                            height: 22,
                            backgroundColor:
                              enq.status === 'NEW'
                                ? alpha(primaryColor, 0.14)
                                : enq.status === 'CONTACTED'
                                  ? alpha('#3B82F6', 0.14)
                                  : alpha('#16A34A', 0.14),
                            color:
                              enq.status === 'NEW'
                                ? primaryColor
                                : enq.status === 'CONTACTED'
                                  ? '#3B82F6'
                                  : '#16A34A',
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ color: 'text.secondary', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                        {new Date(enq.createdAt).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ py: 3, textAlign: 'center' }}>
            No customer inquiries logged yet.
          </Typography>
        )}
      </Paper>
    </Box>
  );
};
