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
import { collectionService } from '../../../features/collections/services/collectionService';
import { SortableHeaderCell } from '../../components/SortableHeaderCell';
import { AdminImageUpload } from '../../components/AdminImageUpload';
import { sortTableData } from '../../utils/sortUtils';

export const AdminCollectionsPage = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortState, setSortState] = useState({ field: 'displayOrder', direction: 'asc' });

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [bannerImageUrl, setBannerImageUrl] = useState('');
  const [displayOrder, setDisplayOrder] = useState(0);
  const [isActive, setIsActive] = useState(true);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const fetchCollections = async () => {
    setLoading(true);
    try {
      const data = await collectionService.getAllAdmin();
      setCollections(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  const handleSort = (field, direction) => {
    setSortState({ field, direction });
  };

  const handleOpenCreate = () => {
    setEditingCollection(null);
    setName('');
    setSlug('');
    setDescription('');
    setBannerImageUrl('');
    setDisplayOrder(collections.length + 1);
    setIsActive(true);
    setError(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (col) => {
    setEditingCollection(col);
    setName(col.name || '');
    setSlug(col.slug || '');
    setDescription(col.description || '');
    setBannerImageUrl(col.bannerImageUrl || '');
    setDisplayOrder(col.displayOrder ?? 0);
    setIsActive(Boolean(col.isActive));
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
        bannerImageUrl: bannerImageUrl.trim() || undefined,
        displayOrder,
        isActive,
      };

      if (editingCollection) {
        const updated = await collectionService.updateCollection(editingCollection.id, payload);
        // Requirement 2: Preserve exact row position in state without moving to the bottom
        setCollections((prev) =>
          prev.map((c) => (c.id === editingCollection.id ? { ...c, ...updated } : c))
        );
      } else {
        const created = await collectionService.createCollection(payload);
        setCollections((prev) => [created, ...prev]);
      }

      setModalOpen(false);
    } catch (err) {
      setError(err.message || 'Failed to save collection');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this collection edit?')) return;
    try {
      await collectionService.deleteCollection(id);
      setCollections((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Filter collections by search
  const filteredCollections = collections.filter((c) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      c.name?.toLowerCase().includes(term) ||
      c.slug?.toLowerCase().includes(term) ||
      c.description?.toLowerCase().includes(term)
    );
  });

  // Sort collections
  const sortedCollections = sortTableData(filteredCollections, sortState.field, sortState.direction);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Signature Collections
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Curate thematic edits (e.g. Royal Bridal Glam, Clean Beauty, Festive Radiance). ({collections.length} edits)
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          tooltip="New Collection"
          onClick={handleOpenCreate}
        >
          New Collection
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
          placeholder="Search collections by name or slug..."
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
                  label="Collection"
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
                  label="Order"
                  field="displayOrder"
                  type="number"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <TableCell sx={{ fontWeight: 700 }}>Products</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Active</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedCollections.map((col) => (
                <TableRow key={col.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar
                        variant="rounded"
                        src={col.bannerImageUrl}
                        alt={col.name}
                        sx={{
                          width: 56,
                          height: 40,
                          backgroundColor: (theme) =>
                            theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : (theme.palette.subtle || '#FAF7F5'),
                          border: (theme) => `1px solid ${theme.palette.divider}`,
                        }}
                      />
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {col.name}
                        </Typography>
                        {col.description && (
                          <Typography variant="caption" color="text.secondary" sx={{ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {col.description}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{col.slug}</TableCell>
                  <TableCell>{col.displayOrder}</TableCell>
                  <TableCell>{col.products?.length ?? col.productCount ?? 0} items</TableCell>
                  <TableCell>{col.isActive ? 'Active' : 'Hidden'}</TableCell>
                  <TableCell align="right">
                    <Tooltip title="Edit Collection" arrow enterDelay={200}>
                      <IconButton size="small" onClick={() => handleOpenEdit(col)}>
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete Collection" arrow enterDelay={200}>
                      <IconButton size="small" color="error" onClick={() => handleDelete(col.id)}>
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}

              {sortedCollections.length === 0 && !loading && (
                <TableRow>
                  <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                    No collections found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Collection Form Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingCollection ? 'Edit Collection' : 'Create Collection'}>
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
            label="Collection Name"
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

          {/* Unified Collection Banner Upload & Preview Component */}
          <AdminImageUpload
            label="Collection Banner Image"
            value={bannerImageUrl}
            onChange={setBannerImageUrl}
            previewHeight={110}
            aspectRatio="16/9"
            helperText="Upload wide collection banner. If editing, existing banner is preserved if no new file is chosen."
          />

          <Input
            label="Display Order"
            type="number"
            value={displayOrder}
            onChange={(e) => setDisplayOrder(Number(e.target.value))}
          />

          <Input
            label="Description / Editorial Note"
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
              {editingCollection ? 'Update Collection' : 'Save Collection'}
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};
