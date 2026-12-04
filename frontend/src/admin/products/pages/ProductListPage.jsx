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
import { SortableHeaderCell } from '../../components/SortableHeaderCell';

export const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(() => sessionStorage.getItem('admin_product_search') || '');
  const debouncedSearch = useDebounce(searchTerm, 400);

  // Preserve page and sort in sessionStorage so editing a product does NOT reset the user's position
  const [page, setPage] = useState(() => {
    const saved = sessionStorage.getItem('admin_product_page');
    return saved ? Number(saved) : 0;
  });
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);

  // Sort state: { field: 'name' | 'sku' | 'price' | 'stock' | 'active', direction: 'asc' | 'desc' }
  const [sortState, setSortState] = useState(() => {
    try {
      const saved = sessionStorage.getItem('admin_product_sort');
      return saved ? JSON.parse(saved) : { field: null, direction: null };
    } catch {
      return { field: null, direction: null };
    }
  });

  // Department quick filter (All, Imitation Jewellery, Branded Cosmetics, Gift Items)
  const [departmentFilter, setDepartmentFilter] = useState('ALL');

  // Delete confirmation
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const navigate = useNavigate();

  // Map sortState to backend sort param
  const getBackendSortParam = (field, direction) => {
    if (!field || !direction) return undefined;
    if (field === 'name') return direction === 'asc' ? 'nameasc' : 'namedesc';
    if (field === 'sku') return direction === 'asc' ? 'skuasc' : 'skudesc';
    if (field === 'price') return direction === 'asc' ? 'priceasc' : 'pricedesc';
    if (field === 'stock') return direction === 'asc' ? 'stockasc' : 'stockdesc';
    if (field === 'active') return direction === 'asc' ? 'activeasc' : 'activedesc';
    return undefined;
  };

  const handleSort = (field, direction) => {
    const newSort = { field, direction };
    setSortState(newSort);
    sessionStorage.setItem('admin_product_sort', JSON.stringify(newSort));
    setPage(0);
    sessionStorage.setItem('admin_product_page', '0');
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    sessionStorage.setItem('admin_product_page', String(newPage));
  };

  const handleSearchChange = (val) => {
    setSearchTerm(val);
    sessionStorage.setItem('admin_product_search', val);
    setPage(0);
    sessionStorage.setItem('admin_product_page', '0');
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Combine search and department filter if selected
      let effectiveSearch = debouncedSearch.trim();
      if (departmentFilter !== 'ALL') {
        effectiveSearch = effectiveSearch
          ? `${effectiveSearch} ${departmentFilter}`
          : departmentFilter;
      }

      const sortParam = getBackendSortParam(sortState.field, sortState.direction);

      const response = await adminProductService.getAllProducts({
        search: effectiveSearch || undefined,
        sort: sortParam,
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
  }, [debouncedSearch, page, sortState, departmentFilter]);

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      await adminProductService.toggleStatus(id, !currentStatus);
      // Update in-place to strictly preserve row position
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
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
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

      {/* Quick Department Filter Chips */}
      {/* <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <Typography variant="caption" sx={{ fontWeight: 700, mr: 0.5, color: 'text.secondary' }}>
          DEPARTMENTS:
        </Typography>
        {[
          { label: 'All Products', value: 'ALL' },
          { label: 'Imitation Jewellery 💍', value: 'Jewellery' },
          { label: 'Branded Cosmetics 💅', value: 'Cosmetics' },
          { label: 'Gift Items 🎁', value: 'Gift' },
        ].map((dep) => (
          <Chip
            key={dep.value}
            label={dep.label}
            size="small"
            clickable
            onClick={() => {
              setDepartmentFilter(dep.value);
              setPage(0);
              sessionStorage.setItem('admin_product_page', '0');
            }}
            sx={{
              fontWeight: 600,
              fontSize: '0.75rem',
              backgroundColor:
                departmentFilter === dep.value ? 'primary.main' : undefined,
              color: departmentFilter === dep.value ? '#FFFFFF' : undefined,
              '&:hover': {
                backgroundColor:
                  departmentFilter === dep.value ? 'primary.dark' : undefined,
              },
            }}
          />
        ))}
      </Box> */}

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
          onChange={(e) => handleSearchChange(e.target.value)}
          fullWidth
          sx={{
            fontSize: '0.85rem',
            height: 36,
            color: (theme) => theme.palette.text.primary,
            '& .MuiInputBase-input': {
              padding: '0 10px !important',
              height: 36,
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
                <SortableHeaderCell
                  label="Product"
                  field="name"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <SortableHeaderCell
                  label="SKU"
                  field="sku"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <TableCell sx={{ fontWeight: 700 }}>Category &amp; Brand</TableCell>
                <SortableHeaderCell
                  label="Price"
                  field="price"
                  type="number"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <SortableHeaderCell
                  label="Stock"
                  field="stock"
                  type="number"
                  currentSort={sortState}
                  onSort={handleSort}
                />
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
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 2, borderTop: (theme) => `1px solid ${theme.palette.divider}` }}>
            <Pagination
              count={totalPages}
              page={page + 1}
              onChange={(_, p) => handlePageChange(p - 1)}
              color="primary"
              siblingCount={0}
              boundaryCount={1}
            />
          </Box>
        )}
      </Paper>

      {/* Delete Confirmation Modal */}
      <Dialog open={deleteTargetId !== null} onClose={() => setDeleteTargetId(null)}>
        <DialogTitle sx={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700 }}>Delete Product?</DialogTitle>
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
