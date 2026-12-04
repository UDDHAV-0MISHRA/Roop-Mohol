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
  MenuItem,
  Alert,
  Tooltip,
  InputBase,
  Chip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import SearchIcon from '@mui/icons-material/Search';
import { Button } from '../../../components/common/Button/Button';
import { Modal } from '../../../components/common/Modal/Modal';
import { Input } from '../../../components/common/Input/Input';
import { categoryService } from '../../../features/categories/services/categoryService';
import { SortableHeaderCell } from '../../components/SortableHeaderCell';
import { AdminImageUpload } from '../../components/AdminImageUpload';
import { sortTableData } from '../../utils/sortUtils';

export const AdminCategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortState, setSortState] = useState({ field: 'displayOrder', direction: 'asc' });

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [parentId, setParentId] = useState(null);
  const [displayOrder, setDisplayOrder] = useState(0);
  const [isActive, setIsActive] = useState(true);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await categoryService.getAllAdmin();
      setCategories(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSort = (field, direction) => {
    setSortState({ field, direction });
  };

  const handleOpenCreate = () => {
    setEditingCategory(null);
    setName('');
    setSlug('');
    setDescription('');
    setImageUrl('');
    setParentId(null);
    setDisplayOrder(categories.length);
    setIsActive(true);
    setError(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (cat) => {
    setEditingCategory(cat);
    setName(cat.name || '');
    setSlug(cat.slug || '');
    setDescription(cat.description || '');
    setImageUrl(cat.imageUrl || '');
    setParentId(cat.parentId || null);
    setDisplayOrder(cat.displayOrder ?? 0);
    setIsActive(Boolean(cat.isActive));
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
        imageUrl: imageUrl.trim() || undefined,
        parentId,
        displayOrder,
        isActive,
      };

      if (editingCategory) {
        const updated = await categoryService.updateCategory(editingCategory.id, payload);
        // Requirement 2: Preserve exact row position in state without moving to the bottom
        setCategories((prev) =>
          prev.map((c) => (c.id === editingCategory.id ? { ...c, ...updated } : c))
        );
      } else {
        const created = await categoryService.createCategory(payload);
        setCategories((prev) => [created, ...prev]);
      }

      setModalOpen(false);
    } catch (err) {
      setError(err.message || 'Failed to save category');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      await categoryService.deleteCategory(id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Filter categories by search
  const filteredCategories = categories.filter((c) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      c.name?.toLowerCase().includes(term) ||
      c.slug?.toLowerCase().includes(term) ||
      c.parentName?.toLowerCase().includes(term)
    );
  });

  // Sort categories
  const sortedCategories = sortTableData(filteredCategories, sortState.field, sortState.direction);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Category Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Organize departments, parent-child hierarchies, and navigation ordering. ({categories.length} categories)
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          tooltip="New Category"
          onClick={handleOpenCreate}
        >
          New Category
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
          placeholder="Search categories by name, slug, or parent..."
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
                  label="Category"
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
                  label="Parent"
                  field="parentName"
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
                <TableCell sx={{ fontWeight: 700 }}>Active</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedCategories.map((cat) => (
                <TableRow key={cat.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar
                        variant="rounded"
                        src={cat.imageUrl}
                        alt={cat.name}
                        sx={{
                          width: 44,
                          height: 44,
                          backgroundColor: (theme) =>
                            theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : (theme.palette.subtle || '#FAF7F5'),
                          border: (theme) => `1px solid ${theme.palette.divider}`,
                        }}
                      />
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {cat.name}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{cat.slug}</TableCell>
                  <TableCell>{cat.parentName || '—'}</TableCell>
                  <TableCell>{cat.displayOrder}</TableCell>
                  <TableCell>{cat.isActive ? 'Active' : 'Hidden'}</TableCell>
                  <TableCell align="right">
                    <Tooltip title="Edit Category" arrow enterDelay={200}>
                      <IconButton size="small" onClick={() => handleOpenEdit(cat)}>
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete Category" arrow enterDelay={200}>
                      <IconButton size="small" color="error" onClick={() => handleDelete(cat.id)}>
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}

              {sortedCategories.length === 0 && !loading && (
                <TableRow>
                  <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                    No categories found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Category Create/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCategory ? 'Edit Category' : 'Create Category'}
      >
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
            label="Category Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <Input
            label="Slug (Optional)"
            placeholder="auto-generated-if-blank"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
          />

          {/* Unified Image Upload & Preview Component */}
          <AdminImageUpload
            label="Category Image / Banner"
            value={imageUrl}
            onChange={setImageUrl}
            previewHeight={110}
            helperText="Upload category thumbnail or banner. If editing, existing image is preserved if no new file is chosen."
          />

          <Input
            select
            label="Parent Category"
            value={parentId || ''}
            onChange={(e) => setParentId(e.target.value ? Number(e.target.value) : null)}
          >
            <MenuItem value="">— None (Top Level) —</MenuItem>
            {categories
              .filter((c) => !editingCategory || c.id !== editingCategory.id)
              .map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.name}
                </MenuItem>
              ))}
          </Input>

          <Input
            label="Display Order"
            type="number"
            value={displayOrder}
            onChange={(e) => setDisplayOrder(Number(e.target.value))}
          />

          <Input
            label="Description"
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
              {editingCategory ? 'Update Category' : 'Save Category'}
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};
