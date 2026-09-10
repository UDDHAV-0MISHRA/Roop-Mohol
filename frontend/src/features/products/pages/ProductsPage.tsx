import React, { useEffect, useState, useMemo } from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Paper,
  InputBase,
  Slider,
  FormControl,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Chip,
  IconButton,
  Divider,
  Pagination as MuiPagination,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import SortIcon from '@mui/icons-material/Sort';
import ClearIcon from '@mui/icons-material/Clear';
import { useSearchParams } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { ProductGrid } from '../../../components/product/ProductGrid/ProductGrid';
import { BottomSheet } from '../../../components/common/BottomSheet/BottomSheet';
import { Button } from '../../../components/common/Button/Button';
import { productService } from '../services/productService';
import { categoryService } from '../../categories/services/categoryService';
import { brandService } from '../../brands/services/brandService';
import { useDebounce } from '../../../hooks/useDebounce';
import { Product } from '../../../types/product';
import { Category } from '../../../types/category';
import { Brand } from '../../../types/brand';
import { formatPrice } from '../../../app/config';

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Data states
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);

  // Filter & Search states (initialized from URL params)
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const debouncedSearch = useDebounce(searchTerm, 400);

  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || '');
  const [selectedBrand, setSelectedBrand] = useState<string>(searchParams.get('brand') || '');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [inStockOnly, setInStockOnly] = useState<boolean>(searchParams.get('inStock') === 'true');
  const [sortOption, setSortOption] = useState<string>(searchParams.get('sort') || 'newest');

  // Mobile Bottom Sheet state
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Load Categories & Brands
  useEffect(() => {
    categoryService.getCategories().then(setCategories).catch(console.error);
    brandService.getBrands().then(setBrands).catch(console.error);
  }, []);

  // Fetch Products when filters or debounced search change
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await productService.getProducts({
          search: debouncedSearch || undefined,
          category: selectedCategory || undefined,
          brand: selectedBrand || undefined,
          minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
          maxPrice: priceRange[1] < 10000 ? priceRange[1] : undefined,
          inStock: inStockOnly || undefined,
          sort: sortOption,
          page: currentPage,
          size: 16,
        });

        setProducts(response.content);
        setTotalPages(response.totalPages);
        setTotalElements(response.totalElements);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedSearch, selectedCategory, selectedBrand, priceRange, inStockOnly, sortOption, currentPage]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedBrand('');
    setPriceRange([0, 10000]);
    setInStockOnly(false);
    setSortOption('newest');
    setCurrentPage(0);
    setSearchParams({});
  };

  const hasActiveFilters = useMemo(() => {
    return (
      searchTerm.length > 0 ||
      selectedCategory.length > 0 ||
      selectedBrand.length > 0 ||
      priceRange[0] > 0 ||
      priceRange[1] < 10000 ||
      inStockOnly
    );
  }, [searchTerm, selectedCategory, selectedBrand, priceRange, inStockOnly]);

  // Render Filter Form (Reused for both desktop sidebar and mobile bottom sheet)
  const renderFilterContent = () => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Categories Filter */}
      <Box>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, letterSpacing: '0.04em' }}>
          Categories
        </Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedCategory === ''}
                onChange={() => setSelectedCategory('')}
                size="small"
                sx={{ color: '#B86B60', '&.Mui-checked': { color: '#B86B60' } }}
              />
            }
            label={<Typography variant="body2">All Categories</Typography>}
          />
          {categories.map((cat) => (
            <FormControlLabel
              key={cat.id}
              control={
                <Checkbox
                  checked={selectedCategory === cat.slug}
                  onChange={() => setSelectedCategory(selectedCategory === cat.slug ? '' : cat.slug)}
                  size="small"
                  sx={{ color: '#B86B60', '&.Mui-checked': { color: '#B86B60' } }}
                />
              }
              label={<Typography variant="body2">{cat.name}</Typography>}
            />
          ))}
        </FormGroup>
      </Box>

      <Divider />

      {/* Brands Filter */}
      <Box>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, letterSpacing: '0.04em' }}>
          Brands
        </Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedBrand === ''}
                onChange={() => setSelectedBrand('')}
                size="small"
                sx={{ color: '#B86B60', '&.Mui-checked': { color: '#B86B60' } }}
              />
            }
            label={<Typography variant="body2">All Brands</Typography>}
          />
          {brands.map((b) => (
            <FormControlLabel
              key={b.id}
              control={
                <Checkbox
                  checked={selectedBrand === b.slug}
                  onChange={() => setSelectedBrand(selectedBrand === b.slug ? '' : b.slug)}
                  size="small"
                  sx={{ color: '#B86B60', '&.Mui-checked': { color: '#B86B60' } }}
                />
              }
              label={<Typography variant="body2">{b.name}</Typography>}
            />
          ))}
        </FormGroup>
      </Box>

      <Divider />

      {/* Price Range Slider */}
      <Box>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, letterSpacing: '0.04em' }}>
          Price Range
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
          {formatPrice(priceRange[0])} – {formatPrice(priceRange[1])}
        </Typography>
        <Slider
          value={priceRange}
          onChange={(_, newValue) => setPriceRange(newValue as [number, number])}
          valueLabelDisplay="auto"
          min={0}
          max={10000}
          step={100}
          sx={{ color: '#B86B60' }}
        />
      </Box>

      <Divider />

      {/* Availability Filter */}
      <Box>
        <FormControlLabel
          control={
            <Checkbox
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              size="small"
              sx={{ color: '#B86B60', '&.Mui-checked': { color: '#B86B60' } }}
            />
          }
          label={<Typography variant="body2" sx={{ fontWeight: 600 }}>In Stock Only</Typography>}
        />
      </Box>

      {hasActiveFilters && (
        <Button variant="outlined" color="primary" onClick={handleClearFilters} fullWidth>
          Reset All Filters
        </Button>
      )}
    </Box>
  );

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Breadcrumbs & Title */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="overline" sx={{ color: '#B86B60', fontWeight: 700, letterSpacing: '0.15em' }}>
            HAUTE CATALOG
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.875rem', sm: '2.5rem' }, color: '#1C1A1A' }}>
            All Luxury Products
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Showing {totalElements} exquisite beauty formulations
          </Typography>
        </Box>

        {/* Search, Sort, and Mobile Filter Toggle Controls */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2,
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 3,
            p: 2,
            backgroundColor: '#FFFFFF',
            borderRadius: 3,
            border: '1px solid #EAE3DD',
          }}
        >
          {/* Debounced Search Field */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#F9F6F3',
              borderRadius: '24px',
              px: 2,
              py: 0.5,
              flexGrow: { xs: 1, sm: 0 },
              minWidth: { xs: '100%', sm: 300 },
              border: '1px solid #EBE4DE',
            }}
          >
            <SearchIcon sx={{ color: '#8A807A', mr: 1, fontSize: 20 }} />
            <InputBase
              placeholder="Search products, shades, ingredients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ width: '100%', fontSize: '0.875rem' }}
            />
            {searchTerm && (
              <IconButton size="small" onClick={() => setSearchTerm('')}>
                <ClearIcon sx={{ fontSize: 16 }} />
              </IconButton>
            )}
          </Box>

          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', width: { xs: '100%', sm: 'auto' }, justifyContent: 'space-between' }}>
            {/* Mobile Filter Button */}
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={() => setMobileFilterOpen(true)}
              sx={{
                display: { xs: 'flex', md: 'none' },
                borderColor: '#EAE3DD',
                color: '#1C1A1A',
                flexGrow: 1,
              }}
            >
              Filters {hasActiveFilters && '(Active)'}
            </Button>

            {/* Sort Dropdown */}
            <FormControl size="small" sx={{ minWidth: 160, flexGrow: { xs: 1, sm: 0 } }}>
              <Select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                sx={{
                  borderRadius: '20px',
                  backgroundColor: '#F9F6F3',
                  fontSize: '0.875rem',
                }}
              >
                <MenuItem value="newest">Newest Arrivals</MenuItem>
                <MenuItem value="bestseller">Best Sellers</MenuItem>
                <MenuItem value="priceasc">Price: Low to High</MenuItem>
                <MenuItem value="pricedesc">Price: High to Low</MenuItem>
                <MenuItem value="nameasc">Name: A to Z</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
            {searchTerm && (
              <Chip
                label={`Search: "${searchTerm}"`}
                onDelete={() => setSearchTerm('')}
                size="small"
                sx={{ backgroundColor: '#FDF0ED', color: '#B86B60' }}
              />
            )}
            {selectedCategory && (
              <Chip
                label={`Category: ${categories.find((c) => c.slug === selectedCategory)?.name || selectedCategory}`}
                onDelete={() => setSelectedCategory('')}
                size="small"
                sx={{ backgroundColor: '#FDF0ED', color: '#B86B60' }}
              />
            )}
            {selectedBrand && (
              <Chip
                label={`Brand: ${brands.find((b) => b.slug === selectedBrand)?.name || selectedBrand}`}
                onDelete={() => setSelectedBrand('')}
                size="small"
                sx={{ backgroundColor: '#FDF0ED', color: '#B86B60' }}
              />
            )}
            {(priceRange[0] > 0 || priceRange[1] < 10000) && (
              <Chip
                label={`Price: ${formatPrice(priceRange[0])} - ${formatPrice(priceRange[1])}`}
                onDelete={() => setPriceRange([0, 10000])}
                size="small"
                sx={{ backgroundColor: '#FDF0ED', color: '#B86B60' }}
              />
            )}
            {inStockOnly && (
              <Chip
                label="In Stock Only"
                onDelete={() => setInStockOnly(false)}
                size="small"
                sx={{ backgroundColor: '#FDF0ED', color: '#B86B60' }}
              />
            )}
            <Chip
              label="Clear All"
              onClick={handleClearFilters}
              size="small"
              variant="outlined"
              sx={{ borderColor: '#B86B60', color: '#B86B60' }}
            />
          </Box>
        )}

        {/* Main Grid & Desktop Sidebar */}
        <Grid container spacing={4}>
          {/* Desktop Left Sidebar */}
          <Grid item md={3} sx={{ display: { xs: 'none', md: 'block' } }}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 3,
                border: '1px solid #EAE3DD',
                backgroundColor: '#FFFFFF',
                position: 'sticky',
                top: 90,
              }}
            >
              <Typography variant="h6" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, mb: 2 }}>
                Refine Catalog
              </Typography>
              {renderFilterContent()}
            </Paper>
          </Grid>

          {/* Product Grid Area */}
          <Grid item xs={12} md={9}>
            <ProductGrid
              products={products}
              loading={loading}
              skeletonCount={8}
              emptyTitle="No matching cosmetics found"
              emptyDescription="We could not find any products matching your selected filters. Please adjust your criteria or reset filters."
              onClearFilters={handleClearFilters}
            />

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6, mb: 4 }}>
                <MuiPagination
                  count={totalPages}
                  page={currentPage + 1}
                  onChange={(_, page) => {
                    setCurrentPage(page - 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  color="primary"
                  size={isMobile ? 'medium' : 'large'}
                />
              </Box>
            )}
          </Grid>
        </Grid>

        {/* Mobile Bottom Sheet Filters */}
        <BottomSheet
          open={mobileFilterOpen}
          onClose={() => setMobileFilterOpen(false)}
          title="Filter Products"
        >
          {renderFilterContent()}
          <Box sx={{ mt: 3, pb: 2 }}>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={() => setMobileFilterOpen(false)}
            >
              Apply Filters ({totalElements} Results)
            </Button>
          </Box>
        </BottomSheet>
      </Container>
    </PageContainer>
  );
};
