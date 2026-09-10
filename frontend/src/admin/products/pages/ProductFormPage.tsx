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
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Alert,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddIcon from '@mui/icons-material/Add';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '../../../components/common/Input/Input';
import { Button } from '../../../components/common/Button/Button';
import { adminProductService } from '../services/adminProductService';
import { productService } from '../../../features/products/services/productService';
import { categoryService } from '../../../features/categories/services/categoryService';
import { brandService } from '../../../features/brands/services/brandService';
import { Category } from '../../../types/category';
import { Brand } from '../../../types/brand';
import { ProductImage, ProductVariant, ProductFeature, ProductFormData } from '../../../types/product';

const productFormSchema = z.object({
  name: z.string().min(2, 'Product name is required'),
  slug: z.string().optional(),
  sku: z.string().min(2, 'SKU is required'),
  categoryId: z.coerce.number().optional().nullable(),
  brandId: z.coerce.number().optional().nullable(),
  shortDesc: z.string().optional(),
  description: z.string().optional(),
  price: z.coerce.number().min(0.01, 'Price must be greater than 0'),
  originalPrice: z.coerce.number().optional().nullable(),
  discountPercentage: z.coerce.number().optional().nullable(),
  stockQuantity: z.coerce.number().min(0, 'Stock quantity cannot be negative'),
  isFeatured: z.boolean().default(false),
  isTrending: z.boolean().default(false),
  isNewArrival: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

type ProductFormDataInputs = z.infer<typeof productFormSchema>;

export const ProductFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [images, setImages] = useState<ProductImage[]>([]);
  const [variants, setVariants] = useState<ProductVariant[]>([]);
  const [features, setFeatures] = useState<ProductFeature[]>([]);

  const [newImageUrl, setNewImageUrl] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  // New variant temp inputs
  const [newVariantName, setNewVariantName] = useState('Shade');
  const [newVariantValue, setNewVariantValue] = useState('');
  const [newVariantPrice, setNewVariantPrice] = useState('');
  const [newVariantStock, setNewVariantStock] = useState('20');
  const [newVariantSku, setNewVariantSku] = useState('');

  // New feature temp inputs
  const [newFeatureType, setNewFeatureType] = useState<'BENEFIT' | 'INGREDIENT' | 'HOW_TO_USE'>('BENEFIT');
  const [newFeatureValue, setNewFeatureValue] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ProductFormDataInputs>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: '',
      sku: '',
      price: 999,
      originalPrice: 1199,
      stockQuantity: 50,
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
            name: data.name,
            slug: data.slug,
            sku: data.sku,
            categoryId: data.categoryId,
            brandId: data.brandId,
            shortDesc: data.shortDesc || '',
            description: data.description || '',
            price: data.price,
            originalPrice: data.originalPrice,
            discountPercentage: data.discountPercentage,
            stockQuantity: data.stockQuantity,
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

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const res = await adminProductService.uploadImage(file);
      const isFirst = images.length === 0;
      setImages((prev) => [
        ...prev,
        {
          imageUrl: res.fileUrl,
          displayOrder: prev.length,
          isPrimary: isFirst,
        },
      ]);
    } catch (err: any) {
      setApiError(err.message || 'Image upload failed');
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleSetPrimaryImage = (index: number) => {
    setImages((prev) =>
      prev.map((img, i) => ({
        ...img,
        isPrimary: i === index,
      }))
    );
  };

  const handleRemoveImage = (index: number) => {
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

  const handleRemoveVariant = (index: number) => {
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

  const handleRemoveFeature = (index: number) => {
    setFeatures((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit
  const onSubmit = async (data: ProductFormDataInputs) => {
    setSubmitting(true);
    setApiError(null);
    try {
      const payload: ProductFormData = {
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
    } catch (err: any) {
      setApiError(err.message || 'Failed to save product');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box>
      {/* Top Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <IconButton component={Link} to="/admin/products" size="small">
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
          {isEdit ? 'Edit Product Details' : 'Create New Luxury Formulation'}
        </Typography>
      </Box>

      {apiError && <Alert severity="error" sx={{ mb: 3 }}>{apiError}</Alert>}

      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={3}>
          {/* Left Column: Basic Info & Features */}
          <Grid item xs={12} lg={8}>
            {/* Basic Information */}
            <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid #EAE3DD', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Basic Information
              </Typography>

              <Grid container spacing={2}>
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
                    defaultValue=""
                    {...register('categoryId')}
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
                    defaultValue=""
                    {...register('brandId')}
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

            {/* Images Manager */}
            <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid #EAE3DD', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                Product Gallery &amp; Images
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                Upload photos directly or add image URLs. Click the star icon to set the primary thumbnail.
              </Typography>

              {/* Add Image Controls */}
              <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
                <Grid item xs={12} sm={7}>
                  <Input
                    placeholder="Paste image URL (https://...)"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                  />
                </Grid>
                <Grid item xs={6} sm={2.5}>
                  <Button variant="outlined" fullWidth onClick={handleAddImageUrl}>
                    Add URL
                  </Button>
                </Grid>
                <Grid item xs={6} sm={2.5}>
                  <Button
                    variant="contained"
                    component="label"
                    fullWidth
                    loading={uploadingImage}
                    startIcon={<AddPhotoAlternateIcon />}
                  >
                    Upload
                    <input type="file" hidden accept="image/*" onChange={handleFileUpload} />
                  </Button>
                </Grid>
              </Grid>

              {/* Images Grid */}
              <Grid container spacing={2}>
                {images.map((img, idx) => (
                  <Grid item xs={6} sm={4} md={3} key={idx}>
                    <Box
                      sx={{
                        position: 'relative',
                        border: img.isPrimary ? '2px solid #B86B60' : '1px solid #EAE3DD',
                        borderRadius: 2,
                        overflow: 'hidden',
                        paddingTop: '100%',
                        backgroundColor: '#FAF7F5',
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
                        <IconButton size="small" onClick={() => handleSetPrimaryImage(idx)} sx={{ color: img.isPrimary ? '#D4AF37' : '#FFFFFF' }}>
                          {img.isPrimary ? <StarIcon fontSize="small" /> : <StarBorderIcon fontSize="small" />}
                        </IconButton>
                        <IconButton size="small" onClick={() => handleRemoveImage(idx)} sx={{ color: '#FF6B6B' }}>
                          <DeleteOutlineIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            {/* Variants Manager (Shades / Sizes) */}
            <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid #EAE3DD', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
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
                <Grid item xs={4} sm={2}>
                  <Input
                    label="Price (₹)"
                    type="number"
                    value={newVariantPrice}
                    onChange={(e) => setNewVariantPrice(e.target.value)}
                  />
                </Grid>
                <Grid item xs={4} sm={2}>
                  <Input
                    label="Stock"
                    type="number"
                    value={newVariantStock}
                    onChange={(e) => setNewVariantStock(e.target.value)}
                  />
                </Grid>
                <Grid item xs={4} sm={2}>
                  <Button variant="outlined" fullWidth onClick={handleAddVariant} startIcon={<AddIcon />}>
                    Add
                  </Button>
                </Grid>
              </Grid>

              {variants.length > 0 && (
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
                          <IconButton size="small" color="error" onClick={() => handleRemoveVariant(idx)}>
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </Paper>

            {/* Features Accordions (Benefits, Ingredients, Usage) */}
            <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid #EAE3DD' }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                Product Features &amp; Specifications
              </Typography>

              <Grid container spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                <Grid item xs={12} sm={3}>
                  <Input
                    select
                    label="Section Type"
                    value={newFeatureType}
                    onChange={(e) => setNewFeatureType(e.target.value as any)}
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
                          <IconButton size="small" color="error" onClick={() => handleRemoveFeature(idx)}>
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </Paper>
          </Grid>

          {/* Right Column: Pricing, Inventory, Flags, & Save */}
          <Grid item xs={12} lg={4}>
            {/* Pricing & Stock Card */}
            <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid #EAE3DD', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Pricing &amp; Inventory
              </Typography>

              <Grid container spacing={2}>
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
            <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid #EAE3DD', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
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
