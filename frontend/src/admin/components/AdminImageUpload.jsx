import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Tooltip,
  IconButton,
  Collapse,
  Chip,
} from '@mui/material';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import LinkIcon from '@mui/icons-material/Link';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { adminProductService } from '../products/services/adminProductService';
import { Input } from '../../components/common/Input/Input';

/**
 * AdminImageUpload provides a two-step Choose File + Upload experience (plus URL option)
 * for all admin Add & Edit pages (Categories, Brands, Collections, Banners).
 */
export const AdminImageUpload = ({
  label = 'Image / Photo',
  value = '',
  onChange,
  helperText,
  previewHeight = 120,
  aspectRatio,
}) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [localPreview, setLocalPreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [manualUrl, setManualUrl] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (localPreview) {
        URL.revokeObjectURL(localPreview);
      }
    };
  }, [localPreview]);

  const clearPendingFile = () => {
    if (localPreview) {
      URL.revokeObjectURL(localPreview);
    }
    setSelectedFile(null);
    setLocalPreview('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (PNG, JPG, WEBP, GIF, SVG).');
      return;
    }

    if (localPreview) {
      URL.revokeObjectURL(localPreview);
    }
    setError(null);
    setUploadSuccess(false);
    setSelectedFile(file);
    setLocalPreview(URL.createObjectURL(file));
  };

  const handleUploadSelectedFile = async () => {
    if (!selectedFile) {
      setError('Please choose a file first.');
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const res = await adminProductService.uploadImage(selectedFile);
      if (res?.fileUrl) {
        onChange(res.fileUrl);
        setUploadSuccess(true);
        clearPendingFile();
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Image upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleApplyManualUrl = () => {
    if (manualUrl.trim()) {
      clearPendingFile();
      setUploadSuccess(false);
      onChange(manualUrl.trim());
      setManualUrl('');
      setShowUrlInput(false);
    }
  };

  const handleRemove = () => {
    clearPendingFile();
    setUploadSuccess(false);
    onChange('');
  };

  const activePreviewSrc = localPreview || value;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
        {label}
      </Typography>

      {error && (
        <Alert severity="error" onClose={() => setError(null)} sx={{ py: 0, px: 1.5, fontSize: '0.78rem' }}>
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
        {/* Current or Pending Image Preview */}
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
          {activePreviewSrc ? (
            <>
              <Box
                component="img"
                src={activePreviewSrc}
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
              <Tooltip title={localPreview ? 'Clear chosen file' : 'Remove current image'} arrow>
                <IconButton
                  size="small"
                  onClick={localPreview ? clearPendingFile : handleRemove}
                  sx={{
                    position: 'absolute',
                    top: 4,
                    right: 4,
                    width: 28,
                    height: 28,
                    backgroundColor: 'rgba(0,0,0,0.65)',
                    color: '#FF6B6B',
                    '&:hover': {
                      backgroundColor: 'rgba(0,0,0,0.88)',
                    },
                  }}
                >
                  <DeleteOutlineIcon sx={{ fontSize: 15 }} />
                </IconButton>
              </Tooltip>
            </>
          ) : (
            <Box sx={{ textAlign: 'center', p: 1, color: 'text.secondary' }}>
              <ImageOutlinedIcon sx={{ fontSize: 28, opacity: 0.5, mb: 0.5 }} />
              <Typography variant="caption" sx={{ display: 'block', fontSize: '0.7rem' }}>
                No image
              </Typography>
            </Box>
          )}
        </Box>

        {/* Choose File + Upload + URL Controls */}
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
              variant="outlined"
              color="primary"
              size="small"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              startIcon={<FolderOpenOutlinedIcon sx={{ fontSize: 16 }} />}
              sx={{
                height: 36,
                minHeight: 36,
                borderRadius: '20px',
                fontWeight: 600,
                textTransform: 'none',
                px: 2,
              }}
            >
              Choose File
            </Button>

            <Button
              variant="contained"
              color="primary"
              size="small"
              disabled={uploading || !selectedFile}
              onClick={handleUploadSelectedFile}
              startIcon={uploading ? <CircularProgress size={14} color="inherit" /> : <CloudUploadOutlinedIcon sx={{ fontSize: 16 }} />}
              sx={{
                height: 36,
                minHeight: 36,
                borderRadius: '20px',
                fontWeight: 600,
                textTransform: 'none',
                px: 2,
              }}
            >
              {uploading ? 'Uploading...' : 'Upload'}
            </Button>

            <Button
              variant="text"
              size="small"
              onClick={() => setShowUrlInput((prev) => !prev)}
              startIcon={<LinkIcon sx={{ fontSize: 15 }} />}
              sx={{
                height: 36,
                minHeight: 36,
                fontSize: '0.75rem',
                textTransform: 'none',
                color: 'text.secondary',
              }}
            >
              {showUrlInput ? 'Hide URL' : 'Paste URL'}
            </Button>
          </Box>

          {selectedFile ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Chip
                label={`Selected: ${selectedFile.name} (${Math.max(1, Math.round(selectedFile.size / 1024))} KB)`}
                size="small"
                color="warning"
                variant="outlined"
                sx={{ fontSize: '0.72rem', fontWeight: 600 }}
              />
              <Typography variant="caption" color="primary.main" sx={{ fontWeight: 600 }}>
                Click &ldquo;Upload&rdquo; to save this file.
              </Typography>
            </Box>
          ) : value ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
              {uploadSuccess && <CheckCircleOutlineIcon sx={{ fontSize: 15, color: 'success.main' }} />}
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', wordBreak: 'break-all' }}>
                {uploadSuccess ? 'Uploaded: ' : 'Current: '}
                <strong>{value.substring(value.lastIndexOf('/') + 1) || value}</strong>
              </Typography>
            </Box>
          ) : (
            <Typography variant="caption" color="text.secondary">
              Click <strong>Choose File</strong> to select an image, then click <strong>Upload</strong>.
            </Typography>
          )}

          {helperText && (
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
              {helperText}
            </Typography>
          )}

          {/* Optional manual URL drawer */}
          <Collapse in={showUrlInput}>
            <Box sx={{ display: 'flex', gap: 1, mt: 0.5, alignItems: 'center' }}>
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
                sx={{ height: 36, minHeight: 36, borderRadius: '20px', textTransform: 'none', minWidth: 64 }}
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
