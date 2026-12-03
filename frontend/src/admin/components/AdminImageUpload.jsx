import React, { useState, useRef } from 'react';
import { Box, Typography, Button, CircularProgress, Alert, Tooltip, IconButton, Collapse } from '@mui/material';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import LinkIcon from '@mui/icons-material/Link';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import { adminProductService } from '../products/services/adminProductService';
import { Input } from '../../components/common/Input/Input';

/**
 * AdminImageUpload provides a unified image upload + preview experience for all admin Add & Edit pages.
 *
 * @param {string} label - Form field label (e.g. "Category Image", "Brand Logo", "Banner Image")
 * @param {string} value - Current image URL (from record or state)
 * @param {function} onChange - Callback (newUrl) => void
 * @param {string} helperText - Optional guidance
 * @param {number} previewHeight - Height for preview box in px (default 120)
 * @param {string} aspectRatio - CSS aspect ratio (default '16/9' or '1/1')
 */
export const AdminImageUpload = ({
  label = 'Image / Photo',
  value = '',
  onChange,
  helperText,
  previewHeight = 120,
  aspectRatio,
}) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [manualUrl, setManualUrl] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate image format
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (PNG, JPG, WEBP, GIF, SVG).');
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const res = await adminProductService.uploadImage(file);
      if (res?.fileUrl) {
        onChange(res.fileUrl);
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Image upload failed. Please try again.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleApplyManualUrl = () => {
    if (manualUrl.trim()) {
      onChange(manualUrl.trim());
      setManualUrl('');
      setShowUrlInput(false);
    }
  };

  const handleRemove = () => {
    onChange('');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
        {label}
      </Typography>

      {error && (
        <Alert severity="error" onClose={() => setError(null)} sx={{ py: 0, px: 1.5, fontSize: '0.8rem' }}>
          {error}
        </Alert>
      )}

      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'stretch', sm: 'center' },
          gap: 2,
          p: 2,
          borderRadius: 3,
          border: (theme) => `1px dashed ${theme.palette.divider}`,
          backgroundColor: (theme) =>
            theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : '#FAF7F5',
        }}
      >
        {/* Current Image Preview */}
        <Box
          sx={{
            width: { xs: '100%', sm: 140 },
            height: previewHeight,
            minWidth: 120,
            borderRadius: 2,
            border: (theme) => `1px solid ${theme.palette.divider}`,
            overflow: 'hidden',
            backgroundColor: (theme) =>
              theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            flexShrink: 0,
            ...(aspectRatio ? { aspectRatio } : {}),
          }}
        >
          {value ? (
            <>
              <Box
                component="img"
                src={value}
                alt="Preview"
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  p: 0.5,
                }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/140x120?text=Invalid+Image';
                }}
              />
              <Tooltip title="Remove current image" arrow>
                <IconButton
                  size="small"
                  onClick={handleRemove}
                  sx={{
                    position: 'absolute',
                    top: 4,
                    right: 4,
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    color: '#FF6B6B',
                    '&:hover': {
                      backgroundColor: 'rgba(0,0,0,0.85)',
                    },
                    p: 0.5,
                  }}
                >
                  <DeleteOutlineIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
            </>
          ) : (
            <Box sx={{ textAlign: 'center', p: 1, color: 'text.secondary' }}>
              <ImageOutlinedIcon sx={{ fontSize: 32, opacity: 0.5, mb: 0.5 }} />
              <Typography variant="caption" sx={{ display: 'block', fontSize: '0.7rem' }}>
                No image
              </Typography>
            </Box>
          )}
        </Box>

        {/* Upload Controls */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, flexGrow: 1 }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
            <input
              type="file"
              ref={fileInputRef}
              hidden
              accept="image/*"
              onChange={handleFileChange}
            />

            <Button
              variant="contained"
              color="primary"
              size="small"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              startIcon={uploading ? <CircularProgress size={16} color="inherit" /> : <CloudUploadOutlinedIcon />}
              sx={{
                borderRadius: '20px',
                fontWeight: 600,
                textTransform: 'none',
                px: 2,
              }}
            >
              {uploading ? 'Uploading...' : value ? 'Replace Image' : 'Choose File / Upload'}
            </Button>

            <Button
              variant="text"
              size="small"
              onClick={() => setShowUrlInput((prev) => !prev)}
              startIcon={<LinkIcon sx={{ fontSize: 16 }} />}
              sx={{
                fontSize: '0.75rem',
                textTransform: 'none',
                color: 'text.secondary',
              }}
            >
              {showUrlInput ? 'Hide URL input' : 'Or paste URL'}
            </Button>
          </Box>

          {value ? (
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', wordBreak: 'break-all' }}>
              Current: <strong>{value.substring(value.lastIndexOf('/') + 1) || value}</strong>
            </Typography>
          ) : (
            <Typography variant="caption" color="text.secondary">
              Upload a new image file from your device.
            </Typography>
          )}

          {helperText && (
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
              {helperText}
            </Typography>
          )}

          {/* Optional manual URL drawer */}
          <Collapse in={showUrlInput}>
            <Box sx={{ display: 'flex', gap: 1, mt: 1, alignItems: 'center' }}>
              <Input
                size="small"
                placeholder="https://..."
                value={manualUrl}
                onChange={(e) => setManualUrl(e.target.value)}
                sx={{ flexGrow: 1 }}
              />
              <Button
                variant="outlined"
                size="small"
                onClick={handleApplyManualUrl}
                sx={{ borderRadius: '20px', textTransform: 'none', minWidth: 60 }}
              >
                Set
              </Button>
            </Box>
          </Collapse>
        </Box>
      </Box>
    </Box>
  );
};
