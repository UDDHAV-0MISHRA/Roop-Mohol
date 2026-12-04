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
  Grid,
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
import { bannerService } from '../../../features/banners/services/bannerService';
import { SortableHeaderCell } from '../../components/SortableHeaderCell';
import { AdminImageUpload } from '../../components/AdminImageUpload';
import { sortTableData } from '../../utils/sortUtils';

export const AdminBannersPage = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortState, setSortState] = useState({ field: 'displayOrder', direction: 'asc' });

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [desktopImageUrl, setDesktopImageUrl] = useState('');
  const [mobileImageUrl, setMobileImageUrl] = useState('');
  const [buttonText, setButtonText] = useState('EXPLORE NOW');
  const [buttonLink, setButtonLink] = useState('/products');
  const [displayOrder, setDisplayOrder] = useState(0);
  const [isActive, setIsActive] = useState(true);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const data = await bannerService.getAllAdmin();
      setBanners(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleSort = (field, direction) => {
    setSortState({ field, direction });
  };

  const handleOpenCreate = () => {
    setEditingBanner(null);
    setTitle('');
    setSubtitle('');
    setDesktopImageUrl('');
    setMobileImageUrl('');
    setButtonText('EXPLORE NOW');
    setButtonLink('/products');
    setDisplayOrder(banners.length + 1);
    setIsActive(true);
    setError(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (banner) => {
    setEditingBanner(banner);
    setTitle(banner.title || '');
    setSubtitle(banner.subtitle || '');
    setDesktopImageUrl(banner.desktopImageUrl || '');
    setMobileImageUrl(banner.mobileImageUrl || '');
    setButtonText(banner.buttonText || '');
    setButtonLink(banner.buttonLink || '');
    setDisplayOrder(banner.displayOrder ?? 0);
    setIsActive(Boolean(banner.isActive));
    setError(null);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!title.trim() || !desktopImageUrl.trim()) return;

    setSaving(true);
    setError(null);
    try {
      const payload = {
        title: title.trim(),
        subtitle: subtitle.trim() || undefined,
        desktopImageUrl: desktopImageUrl.trim(),
        mobileImageUrl: mobileImageUrl.trim() || undefined,
        buttonText: buttonText.trim() || undefined,
        buttonLink: buttonLink.trim() || undefined,
        displayOrder,
        isActive,
      };

      if (editingBanner) {
        const updated = await bannerService.updateBanner(editingBanner.id, payload);
        // Requirement 2: Preserve exact row position in state without moving to the bottom
        setBanners((prev) =>
          prev.map((b) => (b.id === editingBanner.id ? { ...b, ...updated } : b))
        );
      } else {
        const created = await bannerService.createBanner(payload);
        setBanners((prev) => [created, ...prev]);
      }

      setModalOpen(false);
    } catch (err) {
      setError(err.message || 'Failed to save banner');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this homepage hero banner?')) return;
    try {
      await bannerService.deleteBanner(id);
      setBanners((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Filter banners by search
  const filteredBanners = banners.filter((b) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      b.title?.toLowerCase().includes(term) ||
      b.subtitle?.toLowerCase().includes(term) ||
      b.buttonText?.toLowerCase().includes(term)
    );
  });

  // Sort banners
  const sortedBanners = sortTableData(filteredBanners, sortState.field, sortState.direction);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Homepage Banners
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage full-width desktop and mobile slider promotions. ({banners.length} banners)
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          tooltip="New Banner"
          onClick={handleOpenCreate}
        >
          New Banner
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
          placeholder="Search banners by headline, subtitle, or button..."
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
                <TableCell sx={{ fontWeight: 700 }}>Preview</TableCell>
                <SortableHeaderCell
                  label="Headline"
                  field="title"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <SortableHeaderCell
                  label="CTA Button"
                  field="buttonText"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <SortableHeaderCell
                  label="Link"
                  field="buttonLink"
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
              {sortedBanners.map((b) => (
                <TableRow key={b.id} hover>
                  <TableCell>
                    <Avatar
                      variant="rounded"
                      src={b.desktopImageUrl}
                      alt={b.title}
                      sx={{
                        width: 80,
                        height: 45,
                        borderRadius: 1.5,
                        backgroundColor: (theme) =>
                          theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : (theme.palette.subtle || '#FAF7F5'),
                        border: (theme) => `1px solid ${theme.palette.divider}`,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {b.title}
                    </Typography>
                    {b.subtitle && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                        {b.subtitle}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>
                      {b.buttonText || '—'}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{b.buttonLink || '—'}</TableCell>
                  <TableCell>{b.displayOrder}</TableCell>
                  <TableCell>{b.isActive ? 'Active' : 'Hidden'}</TableCell>
                  <TableCell align="right">
                    <Tooltip title="Edit Banner" arrow enterDelay={200}>
                      <IconButton size="small" onClick={() => handleOpenEdit(b)}>
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete Banner" arrow enterDelay={200}>
                      <IconButton size="small" color="error" onClick={() => handleDelete(b.id)}>
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}

              {sortedBanners.length === 0 && !loading && (
                <TableRow>
                  <TableCell colSpan={7} sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                    No banners found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Banner Form Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingBanner ? 'Edit Hero Banner' : 'Create Hero Banner'}>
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
            label="Banner Headline"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <Input
            label="Subtitle"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
          />

          {/* Unified Desktop Banner Image Upload & Preview Component */}
          <AdminImageUpload
            label="Desktop Banner Image *"
            value={desktopImageUrl}
            onChange={setDesktopImageUrl}
            previewHeight={110}
            aspectRatio="16/6"
            helperText="1600x600 recommended. Upload from device. If editing, existing image is preserved if no new file is chosen."
          />

          {/* Unified Mobile Banner Image Upload & Preview Component */}
          <AdminImageUpload
            label="Mobile Banner Image (Optional)"
            value={mobileImageUrl}
            onChange={setMobileImageUrl}
            previewHeight={110}
            aspectRatio="4/3"
            helperText="800x600 recommended for smartphone displays."
          />

          <Grid container spacing={{ xs: 1.5, sm: 2 }}>
            <Grid item xs={12} sm={6}>
              <Input
                label="Button Text"
                placeholder="e.g. SHOP NOW"
                value={buttonText}
                onChange={(e) => setButtonText(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Input
                label="Button Link URL"
                placeholder="e.g. /products"
                value={buttonLink}
                onChange={(e) => setButtonLink(e.target.value)}
              />
            </Grid>
          </Grid>

          <Input
            label="Display Order"
            type="number"
            value={displayOrder}
            onChange={(e) => setDisplayOrder(Number(e.target.value))}
          />

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, pt: 0.5 }}>
            <Button variant="outlined" onClick={() => setModalOpen(false)} disabled={saving} size="small">
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary" loading={saving} size="small">
              {editingBanner ? 'Update Banner' : 'Save Banner'}
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};
