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
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { Button } from '../../../components/common/Button/Button';
import { Modal } from '../../../components/common/Modal/Modal';
import { Input } from '../../../components/common/Input/Input';
import { bannerService } from '../../../features/banners/services/bannerService';
import { HomepageBanner, BannerFormData } from '../../../types/banner';

export const AdminBannersPage: React.FC = () => {
  const [banners, setBanners] = useState<HomepageBanner[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<HomepageBanner[] | any>(null);

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [desktopImageUrl, setDesktopImageUrl] = useState('');
  const [mobileImageUrl, setMobileImageUrl] = useState('');
  const [buttonText, setButtonText] = useState('EXPLORE NOW');
  const [buttonLink, setButtonLink] = useState('/products');
  const [displayOrder, setDisplayOrder] = useState(0);
  const [isActive, setIsActive] = useState(true);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

  const handleOpenEdit = (banner: HomepageBanner) => {
    setEditingBanner(banner);
    setTitle(banner.title);
    setSubtitle(banner.subtitle || '');
    setDesktopImageUrl(banner.desktopImageUrl);
    setMobileImageUrl(banner.mobileImageUrl || '');
    setButtonText(banner.buttonText || '');
    setButtonLink(banner.buttonLink || '');
    setDisplayOrder(banner.displayOrder || 0);
    setIsActive(Boolean(banner.isActive));
    setError(null);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !desktopImageUrl.trim()) return;

    setSaving(true);
    setError(null);
    try {
      const payload: BannerFormData = {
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
        await bannerService.updateBanner(editingBanner.id, payload);
      } else {
        await bannerService.createBanner(payload);
      }

      setModalOpen(false);
      fetchBanners();
    } catch (err: any) {
      setError(err.message || 'Failed to save banner');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this homepage hero banner?')) return;
    try {
      await bannerService.deleteBanner(id);
      fetchBanners();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            Homepage Banners
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage full-width desktop and mobile slider promotions.
          </Typography>
        </Box>
        <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={handleOpenCreate}>
          New Banner
        </Button>
      </Box>

      <Paper sx={{ borderRadius: 3, border: '1px solid #EAE3DD', overflow: 'hidden', backgroundColor: '#FFFFFF' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: '#FAF7F5' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Preview</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Headline</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>CTA Button</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Link</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Order</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Active</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {banners.map((b) => (
                <TableRow key={b.id} hover>
                  <TableCell>
                    <Avatar
                      variant="rounded"
                      src={b.desktopImageUrl}
                      alt={b.title}
                      sx={{ width: 80, height: 45, borderRadius: 1.5, border: '1px solid #EAE3DD' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{b.title}</Typography>
                    {b.subtitle && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {b.subtitle}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>{b.buttonText || '—'}</TableCell>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{b.buttonLink || '—'}</TableCell>
                  <TableCell>{b.displayOrder}</TableCell>
                  <TableCell>{b.isActive ? 'Visible' : 'Hidden'}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => handleOpenEdit(b)}>
                      <EditOutlinedIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(b.id)}>
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Banner Form Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingBanner ? 'Edit Banner' : 'Create Banner'}>
        <Box component="form" onSubmit={handleSave} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {error && <Alert severity="error">{error}</Alert>}

          <Input
            label="Banner Headline *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <Input
            label="Subtitle"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
          />

          <Input
            label="Desktop Image URL *"
            placeholder="https://... (1600x600 recommended)"
            value={desktopImageUrl}
            onChange={(e) => setDesktopImageUrl(e.target.value)}
            required
          />

          <Input
            label="Mobile Image URL (Optional)"
            placeholder="https://... (800x600 recommended)"
            value={mobileImageUrl}
            onChange={(e) => setMobileImageUrl(e.target.value)}
          />

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Input
                label="Button Text"
                placeholder="e.g. SHOP NOW"
                value={buttonText}
                onChange={(e) => setButtonText(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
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

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, mt: 1 }}>
            <Button variant="outlined" onClick={() => setModalOpen(false)} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary" loading={saving}>
              Save Banner
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};
