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
  Alert,
  Tooltip,
  InputBase,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import SearchIcon from '@mui/icons-material/Search';
import { Button } from '../../../components/common/Button/Button';
import { Modal } from '../../../components/common/Modal/Modal';
import { Input } from '../../../components/common/Input/Input';
import { brandService } from '../../../features/brands/services/brandService';
import { SortableHeaderCell } from '../../components/SortableHeaderCell';
import { AdminImageUpload } from '../../components/AdminImageUpload';
import { sortTableData } from '../../utils/sortUtils';

export const AdminBrandsPage = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortState, setSortState] = useState({ field: 'name', direction: 'asc' });

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [website, setWebsite] = useState('');
  const [isActive, setIsActive] = useState(true);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const fetchBrands = async () => {
    setLoading(true);
    try {
      const data = await brandService.getAllAdmin();
      setBrands(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const handleSort = (field, direction) => {
    setSortState({ field, direction });
  };

  const handleOpenCreate = () => {
    setEditingBrand(null);
    setName('');
    setSlug('');
    setDescription('');
    setLogoUrl('');
    setWebsite('');
    setIsActive(true);
    setError(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (brand) => {
    setEditingBrand(brand);
    setName(brand.name || '');
    setSlug(brand.slug || '');
    setDescription(brand.description || '');
    setLogoUrl(brand.logoUrl || '');
    setWebsite(brand.website || '');
    setIsActive(Boolean(brand.isActive));
    setError(null);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSaving(true);
    setError(null);
    try {
      const payload = {
        name: name.trim(),
        slug: slug.trim() || undefined,
        description: description.trim() || undefined,
        logoUrl: logoUrl.trim() || undefined,
        website: website.trim() || undefined,
        isActive,
      };

      if (editingBrand) {
        const updated = await brandService.updateBrand(editingBrand.id, payload);
        // Requirement 2: Preserve exact row position in state without moving to the bottom
        setBrands((prev) =>
          prev.map((b) => (b.id === editingBrand.id ? { ...b, ...updated } : b))
        );
      } else {
        const created = await brandService.createBrand(payload);
        setBrands((prev) => [created, ...prev]);
      }

      setModalOpen(false);
    } catch (err) {
      setError(err.message || 'Failed to save brand');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this brand partner?')) return;
    try {
      await brandService.deleteBrand(id);
      setBrands((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Filter brands by search
  const filteredBrands = brands.filter((b) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      b.name?.toLowerCase().includes(term) ||
      b.slug?.toLowerCase().includes(term) ||
      b.website?.toLowerCase().includes(term)
    );
  });

  // Sort brands
  const sortedBrands = sortTableData(filteredBrands, sortState.field, sortState.direction);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Brand Partners
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Authorized luxury and artisanal partners featured in the store. ({brands.length} brands)
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          tooltip="Add Brand"
          onClick={handleOpenCreate}
        >
          Add Brand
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
          placeholder="Search brands by name, slug, or website..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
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

      <Paper
        sx={{
          borderRadius: 3,
          border: (theme) => `1px solid ${theme.palette.divider}`,
          overflow: 'hidden',
          backgroundColor: (theme) => theme.palette.background.paper,
        }}
      >
        <TableContainer>
          <Table>
            <TableHead
              sx={{
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : (theme.palette.subtle || '#FAF7F5'),
              }}
            >
              <TableRow>
                <SortableHeaderCell
                  label="Brand"
                  field="name"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <SortableHeaderCell
                  label="Slug"
                  field="slug"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <SortableHeaderCell
                  label="Website"
                  field="website"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <TableCell sx={{ fontWeight: 700 }}>Active</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedBrands.map((b) => (
                <TableRow key={b.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar
                        variant="rounded"
                        src={b.logoUrl}
                        alt={b.name}
                        sx={{
                          width: 44,
                          height: 44,
                          backgroundColor: (theme) =>
                            theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : (theme.palette.subtle || '#FAF7F5'),
                          border: (theme) => `1px solid ${theme.palette.divider}`,
                        }}
                      />
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {b.name}
                        </Typography>
                        {b.description && (
                          <Typography variant="caption" color="text.secondary" sx={{ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {b.description}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{b.slug}</TableCell>
                  <TableCell>
                    {b.website ? (
                      <Box
                        component="a"
                        href={b.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{ color: 'primary.main', fontSize: '0.85rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                      >
                        {b.website.replace(/^https?:\/\//, '')}
                      </Box>
                    ) : (
                      '—'
                    )}
                  </TableCell>
                  <TableCell>{b.isActive ? 'Active' : 'Hidden'}</TableCell>
                  <TableCell align="right">
                    <Tooltip title="Edit Brand" arrow enterDelay={200}>
                      <IconButton size="small" onClick={() => handleOpenEdit(b)}>
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete Brand" arrow enterDelay={200}>
                      <IconButton size="small" color="error" onClick={() => handleDelete(b.id)}>
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}

              {sortedBrands.length === 0 && !loading && (
                <TableRow>
                  <TableCell colSpan={5} sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                    No brands found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Brand Form Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingBrand ? 'Edit Brand' : 'New Brand Partner'}>
        <Box
          component="form"
          onSubmit={handleSave}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: { xs: 2, sm: 2.25 },
          }}
        >
          {error && <Alert severity="error">{error}</Alert>}

          <Input
            label="Brand Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <Input
            label="Slug (Optional)"
            placeholder="auto-generated"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
          />

          {/* Unified Brand Logo Upload & Preview Component */}
          <AdminImageUpload
            label="Brand Logo"
            value={logoUrl}
            onChange={setLogoUrl}
            previewHeight={100}
            helperText="Upload official brand logo. If editing, existing logo is preserved if no new file is chosen."
          />

          <Input
            label="Official Website"
            placeholder="https://..."
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />

          <Input
            label="Brand Philosophy / Description"
            multiline
            rows={2.5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, pt: 0.5 }}>
            <Button variant="outlined" onClick={() => setModalOpen(false)} disabled={saving} size="small">
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary" loading={saving} size="small">
              {editingBrand ? 'Update Brand' : 'Save Brand'}
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};
