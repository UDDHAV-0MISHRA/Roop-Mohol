import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Divider,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  Tooltip,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddIcon from '@mui/icons-material/Add';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '../../../components/common/Input/Input';
import { Button } from '../../../components/common/Button/Button';
import { adminProductService } from '../services/adminProductService';
import { productService } from '../../../features/products/services/productService';
import { categoryService } from '../../../features/categories/services/categoryService';
import { brandService } from '../../../features/brands/services/brandService';

const productFormSchema = z.object({
  name: z.string().min(2, 'Product name is required'),
  slug: z.string().optional(),
  sku: z.string().min(2, 'SKU is required'),
  categoryId: z.union([z.coerce.number(), z.literal(''), z.null()]).optional(),
  brandId: z.union([z.coerce.number(), z.literal(''), z.null()]).optional(),
  shortDesc: z.string().optional(),
  description: z.string().optional(),
  price: z.coerce.number({ invalid_type_error: 'Valid price is required' }).min(0.01, 'Price must be greater than 0'),
  originalPrice: z.union([z.coerce.number(), z.literal(''), z.null()]).optional(),
  discountPercentage: z.union([z.coerce.number(), z.literal(''), z.null()]).optional(),
  stockQuantity: z.coerce.number({ invalid_type_error: 'Valid stock quantity is required' }).min(0, 'Stock quantity cannot be negative'),
  isFeatured: z.boolean().default(false),
  isTrending: z.boolean().default(false),
  isNewArrival: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

export const ProductFormPage = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [images, setImages] = useState([]);
  const [variants, setVariants] = useState([]);
  const [features, setFeatures] = useState([]);

  const [newImageUrl, setNewImageUrl] = useState('');
  const [selectedPrimaryFile, setSelectedPrimaryFile] = useState(null);
  const [primaryLocalPreview, setPrimaryLocalPreview] = useState('');
  const [selectedGalleryFile, setSelectedGalleryFile] = useState(null);
  const [galleryLocalPreview, setGalleryLocalPreview] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  // New variant temp inputs - clean without hardcoded placeholder defaults
  const [newVariantName, setNewVariantName] = useState('');
  const [newVariantValue, setNewVariantValue] = useState('');
  const [newVariantPrice, setNewVariantPrice] = useState('');
  const [newVariantStock, setNewVariantStock] = useState('');
  const [newVariantSku, setNewVariantSku] = useState('');

  // New feature temp inputs
  const [newFeatureType, setNewFeatureType] = useState('BENEFIT');
  const [newFeatureValue, setNewFeatureValue] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: '',
      slug: '',
      sku: '',
      categoryId: '',
      brandId: '',
      shortDesc: '',
      description: '',
      price: '',
      originalPrice: '',
      discountPercentage: '',
      stockQuantity: '',
      isFeatured: false,
      isTrending: false,
      isNewArrival: false,
      isBestSeller: false,
      isActive: true,
    },
  });

  // Watch price changes to auto-calculate discount
  const watchedPrice = watch('price');
  const watchedOrigPrice = watch('originalPrice');

  useEffect(() => {
    if (watchedPrice && watchedOrigPrice && watchedOrigPrice > watchedPrice) {
      const discount = Math.round(((watchedOrigPrice - watchedPrice) / watchedOrigPrice) * 100);
      setValue('discountPercentage', discount);
    }
  }, [watchedPrice, watchedOrigPrice, setValue]);

  // Load dropdown data & product details if editing
  useEffect(() => {
    categoryService.getCategories().then(setCategories).catch(console.error);
    brandService.getBrands().then(setBrands).catch(console.error);

    if (id) {
      productService
        .getProductById(Number(id))
        .then((data) => {
          reset({
            name: data.name || '',
            slug: data.slug || '',
            sku: data.sku || '',
            categoryId: data.categoryId != null ? data.categoryId : '',
            brandId: data.brandId != null ? data.brandId : '',
            shortDesc: data.shortDesc || '',
            description: data.description || '',
            price: data.price != null ? data.price : '',
            originalPrice: data.originalPrice != null ? data.originalPrice : '',
            discountPercentage: data.discountPercentage != null ? data.discountPercentage : '',
            stockQuantity: data.stockQuantity != null ? data.stockQuantity : '',
            isFeatured: Boolean(data.isFeatured),
            isTrending: Boolean(data.isTrending),
            isNewArrival: Boolean(data.isNewArrival),
            isBestSeller: Boolean(data.isBestSeller),
            isActive: Boolean(data.isActive),
          });

          setImages(data.images || []);
          setVariants(data.variants || []);
          setFeatures(data.features || []);
        })
        .catch((err) => {
          setApiError(err.message || 'Failed to fetch product for editing');
        });
    }
  }, [id, reset]);

  // Image handling
  const handleAddImageUrl = () => {
    if (!newImageUrl.trim()) return;
    const isFirst = images.length === 0;
    setImages((prev) => [
      ...prev,
      {
        imageUrl: newImageUrl.trim(),
        displayOrder: prev.length,
        isPrimary: isFirst,
      },
    ]);
    setNewImageUrl('');
  };

  const handleSelectGalleryFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setApiError('Please select a valid image file.');
      return;
    }
    if (galleryLocalPreview) URL.revokeObjectURL(galleryLocalPreview);
    setSelectedGalleryFile(file);
    setGalleryLocalPreview(URL.createObjectURL(file));
    e.target.value = '';
  };

  const handleUploadGalleryFile = async () => {
    if (!selectedGalleryFile) return;
    setUploadingImage(true);
    try {
      const res = await adminProductService.uploadImage(selectedGalleryFile);
      const isFirst = images.length === 0;
      setImages((prev) => [
        ...prev,
        {
          imageUrl: res.fileUrl,
          displayOrder: prev.length,
          isPrimary: isFirst,
        },
      ]);
      if (galleryLocalPreview) URL.revokeObjectURL(galleryLocalPreview);
      setSelectedGalleryFile(null);
      setGalleryLocalPreview('');
    } catch (err) {
      setApiError(err.message || 'Image upload failed');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSelectPrimaryFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setApiError('Please select a valid image file.');
      return;
    }
    if (primaryLocalPreview) URL.revokeObjectURL(primaryLocalPreview);
    setSelectedPrimaryFile(file);
    setPrimaryLocalPreview(URL.createObjectURL(file));
    e.target.value = '';
  };

  const handlePrimaryUpload = async () => {
    if (!selectedPrimaryFile) return;
    setUploadingImage(true);
    try {
      const res = await adminProductService.uploadImage(selectedPrimaryFile);
      setImages((prev) => {
        const hasExisting = prev.length > 0;
        if (hasExisting) {
          const primaryIndex = prev.findIndex((img) => img.isPrimary);
          if (primaryIndex >= 0) {
            return prev.map((img, i) =>
              i === primaryIndex ? { ...img, imageUrl: res.fileUrl } : img
            );
          } else {
            return [{ imageUrl: res.fileUrl, displayOrder: 0, isPrimary: true }, ...prev];
          }
        } else {
          return [{ imageUrl: res.fileUrl, displayOrder: 0, isPrimary: true }];
        }
      });
      if (primaryLocalPreview) URL.revokeObjectURL(primaryLocalPreview);
      setSelectedPrimaryFile(null);
      setPrimaryLocalPreview('');
    } catch (err) {
      setApiError(err.message || 'Image upload failed');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSetPrimaryImage = (index) => {
    setImages((prev) =>
      prev.map((img, i) => ({
        ...img,
        isPrimary: i === index,
      }))
    );
  };

  const handleRemoveImage = (index) => {
    setImages((prev) => {
      const filtered = prev.filter((_, i) => i !== index);
      if (filtered.length > 0 && !filtered.some((img) => img.isPrimary)) {
        filtered[0].isPrimary = true;
      }
      return filtered;
    });
  };

  // Variant handling
  const handleAddVariant = () => {
    if (!newVariantValue.trim()) return;
    setVariants((prev) => [
      ...prev,
      {
        variantName: newVariantName.trim(),
        variantValue: newVariantValue.trim(),
        price: Number(newVariantPrice) || watchedPrice,
        stockQuantity: Number(newVariantStock) || 0,
        sku: newVariantSku.trim() || undefined,
        isActive: true,
      },
    ]);
    setNewVariantValue('');
    setNewVariantPrice('');
    setNewVariantSku('');
  };

  const handleRemoveVariant = (index) => {
    setVariants((prev) => prev.filter((_, i) => i !== index));
  };

  // Feature handling
  const handleAddFeature = () => {
    if (!newFeatureValue.trim()) return;
    setFeatures((prev) => [
      ...prev,
      {
        featureType: newFeatureType,
        featureValue: newFeatureValue.trim(),
        displayOrder: prev.length + 1,
      },
    ]);
    setNewFeatureValue('');
  };

  const handleRemoveFeature = (index) => {
    setFeatures((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit
  const onSubmit = async (data) => {
    setSubmitting(true);
    setApiError(null);
    try {
      const payload = {
        name: data.name,
        slug: data.slug || undefined,
        sku: data.sku,
        price: Number(data.price),
        originalPrice: data.originalPrice ? Number(data.originalPrice) : undefined,
        discountPercentage: data.discountPercentage ? Number(data.discountPercentage) : undefined,
        stockQuantity: Number(data.stockQuantity),
        categoryId: data.categoryId ? Number(data.categoryId) : undefined,
        brandId: data.brandId ? Number(data.brandId) : undefined,
        shortDesc: data.shortDesc,
        description: data.description,
        isFeatured: data.isFeatured,
        isTrending: data.isTrending,
        isNewArrival: data.isNewArrival,
        isBestSeller: data.isBestSeller,
        isActive: data.isActive,
        images,
        variants,
        features,
      };

      if (isEdit && id) {
        await adminProductService.updateProduct(Number(id), payload);
      } else {
        await adminProductService.createProduct(payload);
      }
      navigate('/admin/products');
    } catch (err) {
      setApiError(err.message || 'Failed to save product');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box>
      {/* Top Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <Tooltip title="Back to Products" arrow enterDelay={200}>
          <IconButton component={Link} to="/admin/products" size="small">
            <ArrowBackIcon />
          </IconButton>
        </Tooltip>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          {isEdit ? 'Edit Product Details' : 'Create New Luxury Formulation'}
        </Typography>
      </Box>

      {apiError && <Alert severity="error" sx={{ mb: 3 }}>{apiError}</Alert>}

      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>
          {/* Left Column: Basic Info & Features */}
          <Grid item xs={12} lg={8}>
            {/* Basic Information */}
            <Paper
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: 3,
                border: (theme) => `1px solid ${theme.palette.divider}`,
                backgroundColor: (theme) => theme.palette.background.paper,
                mb: { xs: 2, sm: 2.5, md: 3 },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.05rem', sm: '1.25rem' } }}>
                Basic Information
              </Typography>

              <Grid container spacing={{ xs: 1.5, sm: 2 }}>
                <Grid item xs={12}>
                  <Input
                    label="Product Name *"
                    {...register('name')}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Input
                    label="SKU Identifier *"
                    placeholder="e.g. MAC-LIP-001"
                    {...register('sku')}
                    error={!!errors.sku}
                    helperText={errors.sku?.message}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Input
                    label="Custom Slug (Optional)"
                    placeholder="auto-generated-from-name"
                    {...register('slug')}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Input
                    select
                    label="Category"
                    value={watch('categoryId') ?? ''}
                    onChange={(e) => setValue('categoryId', e.target.value, { shouldValidate: true })}
                  >
                    <MenuItem value="">— None —</MenuItem>
                    {categories.map((c) => (
                      <MenuItem key={c.id} value={c.id}>
                        {c.name}
                      </MenuItem>
                    ))}
                  </Input>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Input
                    select
                    label="Brand"
                    value={watch('brandId') ?? ''}
                    onChange={(e) => setValue('brandId', e.target.value, { shouldValidate: true })}
                  >
                    <MenuItem value="">— None —</MenuItem>
                    {brands.map((b) => (
                      <MenuItem key={b.id} value={b.id}>
                        {b.name}
                      </MenuItem>
                    ))}
                  </Input>
                </Grid>

                <Grid item xs={12}>
                  <Input
                    label="Short Headline / Summary"
                    multiline
                    rows={2}
                    {...register('shortDesc')}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Input
                    label="Full Product Description"
                    multiline
                    rows={4}
                    {...register('description')}
                  />
                </Grid>
              </Grid>
            </Paper>

            {/* Primary & Gallery Images Manager */}
            <Paper
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: 3,
                border: (theme) => `1px solid ${theme.palette.divider}`,
                backgroundColor: (theme) => theme.palette.background.paper,
                mb: { xs: 2, sm: 2.5, md: 3 },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '1.05rem', sm: '1.25rem' } }}>
                Product Image &amp; Gallery
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2.5 }}>
                View existing product image, upload replacement directly from your device, or manage additional gallery photos.
              </Typography>

              {/* Primary Image Upload & Preview Card */}
              {(() => {
                const primaryImage = images.find((img) => img.isPrimary) || images[0];
                return (
                  <Box
                    sx={{
                      p: 2.5,
                      mb: 3,
                      borderRadius: 2.5,
                      border: (theme) => `1px dashed ${theme.palette.divider}`,
                      backgroundColor: (theme) =>
                        theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : '#FAF7F5',
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.primary' }}>
                      Primary Display Image
                    </Typography>

                    <Grid container spacing={2.5} alignItems="center">
                      <Grid item xs={12} sm={4} md={3}>
                        <Box sx={{ textAlign: 'center' }}>
                          <Typography variant="caption" sx={{ display: 'block', mb: 0.75, fontWeight: 600, color: 'text.secondary' }}>
                            Current Image Preview:
                          </Typography>
                          <Box
                            sx={{
                              width: '100%',
                              height: 140,
                              borderRadius: 2,
                              border: (theme) => `1px solid ${theme.palette.divider}`,
                              overflow: 'hidden',
                              backgroundColor: (theme) =>
                                theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.06)' : '#FFFFFF',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {primaryLocalPreview || primaryImage?.imageUrl ? (
                              <Box
                                component="img"
                                src={primaryLocalPreview || primaryImage.imageUrl}
                                alt="Current product display"
                                sx={{ width: '100%', height: '100%', objectFit: 'contain', p: 0.5 }}
                              />
                            ) : (
                              <Typography variant="caption" color="text.secondary">
                                No image uploaded
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} sm={8} md={9}>
                        <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                          Upload New Primary Image:
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
                          Step 1: Choose an image file from your device. Step 2: Click Upload to save it.
                        </Typography>

                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, alignItems: 'center' }}>
                          <Button
                            variant="outlined"
                            component="label"
                            disabled={uploadingImage}
                            startIcon={<FolderOpenOutlinedIcon />}
                            sx={{
                              borderRadius: '20px',
                              px: 2,
                              textTransform: 'none',
                              fontWeight: 600,
                            }}
                          >
                            Choose File
                            <input type="file" hidden accept="image/*" onChange={handleSelectPrimaryFile} />
                          </Button>

                          <Button
                            variant="contained"
                            disabled={uploadingImage || !selectedPrimaryFile}
                            loading={uploadingImage}
                            onClick={handlePrimaryUpload}
                            startIcon={<CloudUploadOutlinedIcon />}
                            sx={{
                              borderRadius: '20px',
                              px: 2,
                              textTransform: 'none',
                              fontWeight: 600,
                            }}
                          >
                            {uploadingImage ? 'Uploading...' : 'Upload'}
                          </Button>

                          {selectedPrimaryFile ? (
                            <Typography variant="caption" color="primary.main" sx={{ fontWeight: 600 }}>
                              Selected: <strong>{selectedPrimaryFile.name}</strong>
                            </Typography>
                          ) : primaryImage?.imageUrl ? (
                            <Typography variant="caption" color="text.secondary">
                              File: <strong>{primaryImage.imageUrl.substring(primaryImage.imageUrl.lastIndexOf('/') + 1)}</strong>
                            </Typography>
                          ) : null}
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                );
              })()}

              {/* Additional Gallery Photos */}
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>
                Additional Gallery Photos (Optional)
              </Typography>

              {/* Add Additional Image Controls */}
              <Grid container spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                <Grid item xs={12} sm={5}>
                  <Input
                    placeholder="Paste image URL (https://...)"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                  />
                </Grid>
                <Grid item xs={6} sm={2}>
                  <Button variant="outlined" fullWidth onClick={handleAddImageUrl}>
                    Add URL
                  </Button>
                </Grid>
                <Grid item xs={6} sm={2.5}>
                  <Button
                    variant="outlined"
                    component="label"
                    fullWidth
                    disabled={uploadingImage}
                    startIcon={<FolderOpenOutlinedIcon />}
                  >
                    Choose File
                    <input type="file" hidden accept="image/*" onChange={handleSelectGalleryFile} />
                  </Button>
                </Grid>
                <Grid item xs={12} sm={2.5}>
                  <Button
                    variant="contained"
                    fullWidth
                    disabled={uploadingImage || !selectedGalleryFile}
                    loading={uploadingImage}
                    onClick={handleUploadGalleryFile}
                    startIcon={<CloudUploadOutlinedIcon />}
                  >
                    Upload
                  </Button>
                </Grid>
              </Grid>
              {selectedGalleryFile && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                  {galleryLocalPreview && (
                    <Box
                      component="img"
                      src={galleryLocalPreview}
                      alt="Selected gallery preview"
                      sx={{ width: 42, height: 42, borderRadius: 1.5, objectFit: 'cover', border: '1px solid #EAE3DD' }}
                    />
                  )}
                  <Typography variant="caption" color="primary.main" sx={{ fontWeight: 600 }}>
                    Ready to upload: <strong>{selectedGalleryFile.name}</strong> — click &ldquo;Upload&rdquo; to add it.
                  </Typography>
                </Box>
              )}

              {/* Images Grid */}
              <Grid container spacing={2}>
                {images.map((img, idx) => (
                  <Grid item xs={6} sm={4} md={3} key={idx}>
                    <Box
                      sx={{
                        position: 'relative',
                        border: (theme) =>
                          img.isPrimary
                            ? `2px solid ${theme.palette.primary.main}`
                            : `1px solid ${theme.palette.divider}`,
                        borderRadius: 2,
                        overflow: 'hidden',
                        paddingTop: '100%',
                        backgroundColor: (theme) =>
                          theme.palette.mode === 'dark'
                            ? 'rgba(255, 255, 255, 0.04)'
                            : (theme.palette.subtle || '#FAF7F5'),
                      }}
                    >
                      <Box
                        component="img"
                        src={img.imageUrl}
                        alt="Product preview"
                        sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 4,
                          right: 4,
                          backgroundColor: 'rgba(0,0,0,0.6)',
                          borderRadius: 1,
                          display: 'flex',
                        }}
                      >
                        <Tooltip title={img.isPrimary ? 'Primary thumbnail' : 'Set as primary thumbnail'} arrow enterDelay={200}>
                          <IconButton size="small" onClick={() => handleSetPrimaryImage(idx)} sx={{ color: img.isPrimary ? '#D4AF37' : '#FFFFFF' }}>
                            {img.isPrimary ? <StarIcon fontSize="small" /> : <StarBorderIcon fontSize="small" />}
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Remove image" arrow enterDelay={200}>
                          <IconButton size="small" onClick={() => handleRemoveImage(idx)} sx={{ color: '#FF6B6B' }}>
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            {/* Variants Manager (Shades / Sizes) */}
            <Paper
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: 3,
                border: (theme) => `1px solid ${theme.palette.divider}`,
                backgroundColor: (theme) => theme.palette.background.paper,
                mb: { xs: 2, sm: 2.5, md: 3 },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '1.05rem', sm: '1.25rem' } }}>
                Product Variants (Shades, Volumes &amp; Sizes)
              </Typography>

              {/* Add Variant Form */}
              <Grid container spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                <Grid item xs={6} sm={3}>
                  <Input
                    label="Type"
                    placeholder="e.g. Shade / Size"
                    value={newVariantName}
                    onChange={(e) => setNewVariantName(e.target.value)}
                  />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Input
                    label="Value"
                    placeholder="e.g. Ruby Woo / 50ml"
                    value={newVariantValue}
                    onChange={(e) => setNewVariantValue(e.target.value)}
                  />
                </Grid>
                <Grid item xs={6} sm={2}>
                  <Input
                    label="Price (₹)"
                    type="number"
                    value={newVariantPrice}
                    onChange={(e) => setNewVariantPrice(e.target.value)}
                  />
                </Grid>
                <Grid item xs={6} sm={2}>
                  <Input
                    label="Stock"
                    type="number"
                    value={newVariantStock}
                    onChange={(e) => setNewVariantStock(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={2}>
                  <Button variant="outlined" fullWidth onClick={handleAddVariant} startIcon={<AddIcon />}>
                    Add
                  </Button>
                </Grid>
              </Grid>

              {variants.length > 0 && (
                <TableContainer sx={{ overflowX: 'auto' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Variant</TableCell>
                      <TableCell>Value</TableCell>
                      <TableCell>Price</TableCell>
                      <TableCell>Stock</TableCell>
                      <TableCell align="right">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {variants.map((v, idx) => (
                      <TableRow key={idx}>
                        <TableCell>{v.variantName}</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>{v.variantValue}</TableCell>
                        <TableCell>₹{v.price}</TableCell>
                        <TableCell>{v.stockQuantity}</TableCell>
                        <TableCell align="right">
                          <Tooltip title="Remove variant" arrow enterDelay={200}>
                            <IconButton size="small" color="error" onClick={() => handleRemoveVariant(idx)}>
                              <DeleteOutlineIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                </TableContainer>
              )}
            </Paper>

            {/* Features Accordions (Benefits, Ingredients, Usage) */}
            <Paper
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: 3,
                border: (theme) => `1px solid ${theme.palette.divider}`,
                backgroundColor: (theme) => theme.palette.background.paper,
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '1.05rem', sm: '1.25rem' } }}>
                Product Features &amp; Specifications
              </Typography>

              <Grid container spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                <Grid item xs={12} sm={3}>
                  <Input
                    select
                    label="Section Type"
                    value={newFeatureType}
                    onChange={(e) => setNewFeatureType(e.target.value)}
                  >
                    <MenuItem value="BENEFIT">Benefit Bullet</MenuItem>
                    <MenuItem value="INGREDIENT">Ingredients</MenuItem>
                    <MenuItem value="HOW_TO_USE">Ritual / How To Use</MenuItem>
                  </Input>
                </Grid>
                <Grid item xs={12} sm={7}>
                  <Input
                    label="Content Description"
                    placeholder="Enter key benefit or instruction..."
                    value={newFeatureValue}
                    onChange={(e) => setNewFeatureValue(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={2}>
                  <Button variant="outlined" fullWidth onClick={handleAddFeature} startIcon={<AddIcon />}>
                    Add
                  </Button>
                </Grid>
              </Grid>

              {features.length > 0 && (
                <TableContainer sx={{ overflowX: 'auto' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Type</TableCell>
                      <TableCell>Content</TableCell>
                      <TableCell align="right">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {features.map((f, idx) => (
                      <TableRow key={idx}>
                        <TableCell sx={{ fontWeight: 600 }}>{f.featureType}</TableCell>
                        <TableCell>{f.featureValue}</TableCell>
                        <TableCell align="right">
                          <Tooltip title="Remove feature" arrow enterDelay={200}>
                            <IconButton size="small" color="error" onClick={() => handleRemoveFeature(idx)}>
                              <DeleteOutlineIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                </TableContainer>
              )}
            </Paper>
          </Grid>

          {/* Right Column: Pricing, Inventory, Flags, & Save */}
          <Grid item xs={12} lg={4}>
            {/* Pricing & Stock Card */}
            <Paper
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: 3,
                border: (theme) => `1px solid ${theme.palette.divider}`,
                backgroundColor: (theme) => theme.palette.background.paper,
                mb: { xs: 2, sm: 2.5, md: 3 },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.05rem', sm: '1.25rem' } }}>
                Pricing &amp; Inventory
              </Typography>

              <Grid container spacing={{ xs: 1.5, sm: 2 }}>
                <Grid item xs={12}>
                  <Input
                    label="Selling Price (₹) *"
                    type="number"
                    {...register('price')}
                    error={!!errors.price}
                    helperText={errors.price?.message}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Input
                    label="Original Price / MRP (₹)"
                    type="number"
                    {...register('originalPrice')}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Input
                    label="Discount % (Auto-calculated)"
                    type="number"
                    {...register('discountPercentage')}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Input
                    label="Base Stock Quantity *"
                    type="number"
                    {...register('stockQuantity')}
                    error={!!errors.stockQuantity}
                    helperText={errors.stockQuantity?.message}
                  />
                </Grid>
              </Grid>
            </Paper>

            {/* Product Visibility & Flags */}
            <Paper
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: 3,
                border: (theme) => `1px solid ${theme.palette.divider}`,
                backgroundColor: (theme) => theme.palette.background.paper,
                mb: { xs: 2, sm: 2.5, md: 3 },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '1.05rem', sm: '1.25rem' } }}>
                Catalog Flags
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <FormControlLabel
                  control={<Checkbox {...register('isFeatured')} checked={watch('isFeatured')} />}
                  label="Featured on Homepage"
                />
                <FormControlLabel
                  control={<Checkbox {...register('isTrending')} checked={watch('isTrending')} />}
                  label="Trending Now"
                />
                <FormControlLabel
                  control={<Checkbox {...register('isNewArrival')} checked={watch('isNewArrival')} />}
                  label="New Arrival"
                />
                <FormControlLabel
                  control={<Checkbox {...register('isBestSeller')} checked={watch('isBestSeller')} />}
                  label="Iconic Best Seller"
                />
                <Divider sx={{ my: 1 }} />
                <FormControlLabel
                  control={<Checkbox {...register('isActive')} checked={watch('isActive')} />}
                  label={<strong>Active in Store Catalog</strong>}
                />
              </Box>
            </Paper>

            {/* Save Button */}
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              loading={submitting}
              sx={{ py: 1.5, fontSize: '1rem', fontWeight: 700 }}
            >
              {isEdit ? 'Save Product Changes' : 'Publish Product to Catalog'}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};
