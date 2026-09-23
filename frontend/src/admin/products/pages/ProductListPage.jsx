import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  IconButton,
  Switch,
  Chip,
  InputBase,
  Pagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import SearchIcon from '@mui/icons-material/Search';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/common/Button/Button';
import { adminProductService } from '../services/adminProductService';
import { useDebounce } from '../../../hooks/useDebounce';
import { formatPrice } from '../../../app/config';

export const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 400);

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);

  // Delete confirmation
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const navigate = useNavigate();

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await adminProductService.getAllProducts({
        search: debouncedSearch || undefined,
        page,
        size: 15,
      });
      setProducts(response.content);
      setTotalPages(response.totalPages);
      setTotalElements(response.totalElements);
    } catch (err) {
      console.error('Error fetching admin products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [debouncedSearch, page]);

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      await adminProductService.toggleStatus(id, !currentStatus);
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, isActive: !currentStatus } : p))
      );
    } catch (err) {
      console.error('Failed to toggle status', err);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTargetId) return;
    setDeleting(true);
    try {
      await adminProductService.deleteProduct(deleteTargetId);
      setDeleteTargetId(null);
      fetchProducts();
    } catch (err) {
      console.error('Failed to delete product', err);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box>
      {/* Header & Action */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            Product Catalog
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage formulations, pricing, shades, inventory, and visibility. ({totalElements} items)
          </Typography>
        </Box>
        <Button
          component={Link}
          to="/admin/products/create"
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          tooltip="Add Product"
        >
          Add Product
        </Button>
      </Box>

      {/* Search Bar */}
      <Paper
        sx={{
          p: 0,
          pl: 2,
          mb: 3,
          borderRadius: '24px',
          border: (theme) => `1px solid ${theme.palette.divider}`,
          display: 'flex',
          alignItems: 'center',
          backgroundColor: (theme) => theme.palette.background.paper,
        }}
      >
        <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
        <InputBase
          placeholder="Search by name, SKU, or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          fullWidth
          sx={{
            fontSize: '0.9rem',
            color: (theme) => theme.palette.text.primary,
            '& .MuiInputBase-input': {
              padding: '11px !important',
            },
            '& input::placeholder': {
              textAlign: 'left',
            },
          }}
        />
      </Paper>

      {/* Products Table */}
      <Paper sx={{ borderRadius: 3, border: (theme) => `1px solid ${theme.palette.divider}`, overflow: 'hidden', backgroundColor: (theme) => theme.palette.background.paper }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.04)' : (theme.palette.subtle || '#FAF7F5') }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Product</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>SKU</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Category &amp; Brand</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Price</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Stock</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Active</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar
                        variant="rounded"
                        src={product.primaryImageUrl}
                        alt={product.name}
                        sx={{
                          width: 48,
                          height: 48,
                          backgroundColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : '#FAF7F5',
                          border: (theme) => `1px solid ${theme.palette.divider}`,
                        }}
                      />
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, color: (theme) => theme.palette.text.primary }}>
                          {product.name}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 0.5, mt: 0.25 }}>
                          {product.isBestSeller && <Chip label="Best" size="small" sx={{ height: 16, fontSize: '0.6rem', fontWeight: 700 }} />}
                          {product.isTrending && (
                            <Chip
                              label="Trend"
                              size="small"
                              sx={{
                                height: 16,
                                fontSize: '0.6rem',
                                fontWeight: 700,
                                backgroundColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(229, 168, 158, 0.15)' : '#FDF0ED',
                                color: 'primary.main',
                              }}
                            />
                          )}
                        </Box>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{product.sku}</TableCell>
                  <TableCell>
                    <Typography variant="body2">{product.categoryName || '—'}</Typography>
                    <Typography variant="caption" color="text.secondary">{product.brandName || '—'}</Typography>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{formatPrice(product.price)}</TableCell>
                  <TableCell>
                    <Chip
                      label={`${product.stockQuantity} in stock`}
                      size="small"
                      color={product.stockQuantity <= 5 ? 'warning' : 'default'}
                      sx={{ fontSize: '0.75rem', fontWeight: 600 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={Boolean(product.isActive)}
                      onChange={() => handleToggleStatus(product.id, Boolean(product.isActive))}
                      color="primary"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Tooltip title="Edit Product">
                      <IconButton
                        component={Link}
                        to={`/admin/products/edit/${product.id}`}
                        size="small"
                        sx={{ color: (theme) => theme.palette.text.primary }}
                      >
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete Product">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => setDeleteTargetId(product.id)}
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}

              {products.length === 0 && !loading && (
                <TableRow>
                  <TableCell colSpan={7} sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                    No products found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {totalPages > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 2, borderTop: '1px solid #EAE3DD' }}>
            <Pagination
              count={totalPages}
              page={page + 1}
              onChange={(_, p) => setPage(p - 1)}
              color="primary"
            />
          </Box>
        )}
      </Paper>

      {/* Delete Confirmation Modal */}
      <Dialog open={deleteTargetId !== null} onClose={() => setDeleteTargetId(null)}>
        <DialogTitle sx={{ fontFamily: "'Playfair Display', serif" }}>Delete Product?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to permanently delete this product? All linked images, variants, and features will also be removed.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button variant="outlined" onClick={() => setDeleteTargetId(null)} disabled={deleting}>
            Cancel
          </Button>
          <Button variant="contained" color="error" onClick={confirmDelete} loading={deleting}>
            Delete Permanently
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
