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
  Avatar,
  Divider,
} from '@mui/material';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import LoyaltyOutlinedIcon from '@mui/icons-material/LoyaltyOutlined';
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';
import ContactMailOutlinedIcon from '@mui/icons-material/ContactMailOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import AddIcon from '@mui/icons-material/Add';
import { Link } from 'react-router-dom';
import { Button } from '../../../components/common/Button/Button';
import { dashboardService, DashboardStats } from '../services/dashboardService';

export const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardService
      .getStats()
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const kpis = [
    {
      title: 'Total Catalog',
      value: stats?.totalProducts ?? 0,
      sub: `${stats?.activeProducts ?? 0} active in store`,
      icon: <Inventory2OutlinedIcon sx={{ fontSize: 28, color: '#B86B60' }} />,
      bg: '#FDF2F0',
      link: '/admin/products',
    },
    {
      title: 'Active Categories',
      value: stats?.totalCategories ?? 0,
      sub: 'Organized departments',
      icon: <CategoryOutlinedIcon sx={{ fontSize: 28, color: '#2563EB' }} />,
      bg: '#EFF6FF',
      link: '/admin/categories',
    },
    {
      title: 'Prestige Brands',
      value: stats?.totalBrands ?? 0,
      sub: 'Official partners',
      icon: <LoyaltyOutlinedIcon sx={{ fontSize: 28, color: '#D97706' }} />,
      bg: '#FFFBEB',
      link: '/admin/brands',
    },
    {
      title: 'Curated Collections',
      value: stats?.totalCollections ?? 0,
      sub: 'Editorial edits',
      icon: <CollectionsBookmarkOutlinedIcon sx={{ fontSize: 28, color: '#7C3AED' }} />,
      bg: '#F5F3FF',
      link: '/admin/collections',
    },
    {
      title: 'New Enquiries',
      value: stats?.newEnquiries ?? 0,
      sub: 'Action required',
      icon: <ContactMailOutlinedIcon sx={{ fontSize: 28, color: '#16A34A' }} />,
      bg: '#F0FDF4',
      badge: stats?.newEnquiries ? 'Action Needed' : undefined,
      link: '/admin/enquiries',
    },
    {
      title: 'Low Stock Alert',
      value: stats?.lowStockProducts ?? 0,
      sub: 'Stock <= 10 units',
      icon: <WarningAmberOutlinedIcon sx={{ fontSize: 28, color: '#DC2626' }} />,
      bg: '#FEF2F2',
      link: '/admin/products',
    },
  ];

  return (
    <Box>
      {/* Welcome Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            Executive Overview
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Real-time catalog analytics and customer consultation monitoring.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button
            component={Link}
            to="/admin/products/create"
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
          >
            Add New Product
          </Button>
        </Box>
      </Box>

      {/* KPI Cards Grid */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {kpis.map((kpi, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <Paper
              component={Link}
              to={kpi.link}
              sx={{
                p: 2.5,
                borderRadius: 3,
                border: '1px solid #EAE3DD',
                backgroundColor: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                textDecoration: 'none',
                transition: 'all 0.25s ease',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
                },
              }}
            >
              <Box
                sx={{
                  width: 54,
                  height: 54,
                  borderRadius: 2.5,
                  backgroundColor: kpi.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {kpi.icon}
              </Box>
              <Box sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="caption" sx={{ color: '#7D7571', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    {kpi.title}
                  </Typography>
                  {kpi.badge && (
                    <Chip label={kpi.badge} size="small" color="error" sx={{ height: 18, fontSize: '0.625rem', fontWeight: 700 }} />
                  )}
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#1C1A1A', my: 0.25 }}>
                  {loading ? '—' : kpi.value}
                </Typography>
                <Typography variant="caption" sx={{ color: '#8A807A' }}>
                  {kpi.sub}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Recent Enquiries Feed */}
      <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid #EAE3DD', backgroundColor: '#FFFFFF' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            Recent Customer Inquiries
          </Typography>
          <Button component={Link} to="/admin/enquiries" variant="text" sx={{ color: '#B86B60', fontWeight: 600 }}>
            View All Enquiries &rarr;
          </Button>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {stats?.recentEnquiries && stats.recentEnquiries.length > 0 ? (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Customer</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Contact</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Product</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stats.recentEnquiries.map((enq) => (
                  <TableRow key={enq.id} hover>
                    <TableCell sx={{ fontWeight: 600 }}>{enq.customerName}</TableCell>
                    <TableCell>
                      <Typography variant="body2">{enq.phone}</Typography>
                      {enq.email && <Typography variant="caption" color="text.secondary">{enq.email}</Typography>}
                    </TableCell>
                    <TableCell>
                      {enq.productName ? (
                        <Typography variant="body2" sx={{ color: '#B86B60', fontWeight: 500 }}>
                          {enq.productName}
                        </Typography>
                      ) : (
                        <Typography variant="caption" color="text.secondary">General Inquiry</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={enq.status}
                        size="small"
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.65rem',
                          backgroundColor:
                            enq.status === 'NEW'
                              ? '#FDF0ED'
                              : enq.status === 'CONTACTED'
                              ? '#EFF6FF'
                              : '#F0FDF4',
                          color:
                            enq.status === 'NEW'
                              ? '#B86B60'
                              : enq.status === 'CONTACTED'
                              ? '#1D4ED8'
                              : '#15803D',
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ color: '#7D7571', fontSize: '0.8rem' }}>
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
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
