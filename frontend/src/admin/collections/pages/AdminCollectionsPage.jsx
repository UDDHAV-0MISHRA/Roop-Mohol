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
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { Button } from '../../../components/common/Button/Button';
import { Modal } from '../../../components/common/Modal/Modal';
import { Input } from '../../../components/common/Input/Input';
import { collectionService } from '../../../features/collections/services/collectionService';

export const AdminCollectionsPage = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);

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
    setName(col.name);
    setSlug(col.slug);
    setDescription(col.description || '');
    setBannerImageUrl(col.bannerImageUrl || '');
    setDisplayOrder(col.displayOrder || 0);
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
        await collectionService.updateCollection(editingCollection.id, payload);
      } else {
        await collectionService.createCollection(payload);
      }

      setModalOpen(false);
      fetchCollections();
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
      fetchCollections();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            Signature Collections
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Curate thematic edits (e.g. Royal Bridal Glam, Clean Beauty, Festive Radiance).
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
                <TableCell sx={{ fontWeight: 700 }}>Collection</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Slug</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Order</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Products</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Active</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {collections.map((col) => (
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
                  <TableCell>{col.productCount || 0}</TableCell>
                  <TableCell>{col.isActive ? 'Active' : 'Draft'}</TableCell>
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

          <Input
            label="Banner Image URL"
            placeholder="https://..."
            value={bannerImageUrl}
            onChange={(e) => setBannerImageUrl(e.target.value)}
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
              Save Collection
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};
