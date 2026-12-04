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
  alpha,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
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
import { formatPrice } from '../../../app/config';

export const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Data states
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);

  // Helper to parse numeric ID array parameters from URL (e.g. ?categoryId=1,2 or ?brandId=3,4)
  const parseIdArrayParam = (paramName) => {
    const values = [
      ...searchParams.getAll(paramName),
      ...searchParams.getAll(paramName + 's'),
      ...searchParams.getAll(paramName + 'Id'),
      ...searchParams.getAll(paramName + 'Ids'),
    ];
    if (values.length === 0) return [];
    return values
      .flatMap((v) => v.split(','))
      .map((s) => Number(s.trim()))
      .filter((n) => !isNaN(n) && n > 0);
  };

  // Filter & Search states (initialized from URL params)
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const debouncedSearch = useDebounce(searchTerm, 400);

  const [selectedCategoryIds, setSelectedCategoryIds] = useState(() => parseIdArrayParam('category'));
  const [selectedBrandIds, setSelectedBrandIds] = useState(() => parseIdArrayParam('brand'));
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [inStockOnly, setInStockOnly] = useState(searchParams.get('inStock') === 'true');
  const [sortOption, setSortOption] = useState(searchParams.get('sort') || 'newest');

  // Mobile Bottom Sheet state
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Load Categories & Brands
  useEffect(() => {
    categoryService.getCategories().then(setCategories).catch(console.error);
    brandService.getBrands().then(setBrands).catch(console.error);
  }, []);

  // Convert any slug-based category or brand in initial URL into IDs once data is loaded
  useEffect(() => {
    if (categories.length > 0) {
      const rawCategories = [
        ...searchParams.getAll('category'),
        ...searchParams.getAll('categories'),
      ];
      if (rawCategories.length > 0) {
        const matchedIds = rawCategories
          .flatMap((v) => v.split(','))
          .map((s) => s.trim().toLowerCase())
          .map((term) => {
            const num = Number(term);
            if (!isNaN(num) && num > 0) return num;
            const found = categories.find((c) => c.slug.toLowerCase() === term);
            return found ? found.id : null;
          })
          .filter(Boolean);

        if (matchedIds.length > 0) {
          setSelectedCategoryIds((prev) => Array.from(new Set([...prev, ...matchedIds])));
        }
      }
    }
  }, [categories, searchParams]);

  useEffect(() => {
    if (brands.length > 0) {
      const rawBrands = [
        ...searchParams.getAll('brand'),
        ...searchParams.getAll('brands'),
      ];
      if (rawBrands.length > 0) {
        const matchedIds = rawBrands
          .flatMap((v) => v.split(','))
          .map((s) => s.trim().toLowerCase())
          .map((term) => {
            const num = Number(term);
            if (!isNaN(num) && num > 0) return num;
            const found = brands.find((b) => b.slug.toLowerCase() === term);
            return found ? found.id : null;
          })
          .filter(Boolean);

        if (matchedIds.length > 0) {
          setSelectedBrandIds((prev) => Array.from(new Set([...prev, ...matchedIds])));
        }
      }
    }
  }, [brands, searchParams]);

  // Synchronize URL parameters with filter state using numeric IDs
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set('search', debouncedSearch);
    if (selectedCategoryIds.length > 0) params.set('categoryId', selectedCategoryIds.join(','));
    if (selectedBrandIds.length > 0) params.set('brandId', selectedBrandIds.join(','));
    if (priceRange[0] > 0) params.set('minPrice', String(priceRange[0]));
    if (priceRange[1] < 10000) params.set('maxPrice', String(priceRange[1]));
    if (inStockOnly) params.set('inStock', 'true');
    if (sortOption && sortOption !== 'newest') params.set('sort', sortOption);
    if (currentPage > 0) params.set('page', String(currentPage + 1));

    setSearchParams(params, { replace: true });
  }, [debouncedSearch, selectedCategoryIds, selectedBrandIds, priceRange, inStockOnly, sortOption, currentPage, setSearchParams]);

  // Expand parent categories to also include their child subcategory IDs for product matching
  const effectiveCategoryIds = useMemo(() => {
    if (selectedCategoryIds.length === 0) return [];
    const ids = new Set(selectedCategoryIds);
    selectedCategoryIds.forEach((catId) => {
      categories.forEach((cat) => {
        if (cat.parentId === catId) {
          ids.add(cat.id);
        }
      });
    });
    return Array.from(ids);
  }, [selectedCategoryIds, categories]);

  // Fetch Products when filters or debounced search change
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await productService.getProducts({
          search: debouncedSearch || undefined,
          categoryId: effectiveCategoryIds.length > 0 ? effectiveCategoryIds.join(',') : undefined,
          brandId: selectedBrandIds.length > 0 ? selectedBrandIds.join(',') : undefined,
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
  }, [debouncedSearch, effectiveCategoryIds, selectedBrandIds, priceRange, inStockOnly, sortOption, currentPage]);

  const handleToggleCategory = (catId) => {
    setCurrentPage(0);
    setSelectedCategoryIds((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  const handleSelectAllCategories = () => {
    setCurrentPage(0);
    setSelectedCategoryIds([]);
  };

  const handleToggleBrand = (brandId) => {
    setCurrentPage(0);
    setSelectedBrandIds((prev) =>
      prev.includes(brandId) ? prev.filter((id) => id !== brandId) : [...prev, brandId]
    );
  };

  const handleSelectAllBrands = () => {
    setCurrentPage(0);
    setSelectedBrandIds([]);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategoryIds([]);
    setSelectedBrandIds([]);
    setPriceRange([0, 10000]);
    setInStockOnly(false);
    setSortOption('newest');
    setCurrentPage(0);
    setSearchParams({});
  };

  const hasActiveFilters = useMemo(() => {
    return (
      searchTerm.length > 0 ||
      selectedCategoryIds.length > 0 ||
      selectedBrandIds.length > 0 ||
      priceRange[0] > 0 ||
      priceRange[1] < 10000 ||
      inStockOnly
    );
  }, [searchTerm, selectedCategoryIds, selectedBrandIds, priceRange, inStockOnly]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchTerm) count += 1;
    count += selectedCategoryIds.length;
    count += selectedBrandIds.length;
    if (priceRange[0] > 0 || priceRange[1] < 10000) count += 1;
    if (inStockOnly) count += 1;
    return count;
  }, [searchTerm, selectedCategoryIds, selectedBrandIds, priceRange, inStockOnly]);

  const filterListScrollbar = {
    maxHeight: 220,
    overflowY: 'auto',
    pr: 0.5,
    '&::-webkit-scrollbar': {
      width: '4px',
    },
    '&::-webkit-scrollbar-track': {
      backgroundColor: theme.palette.subtle || theme.palette.background.default,
      borderRadius: '4px',
    },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: theme.palette.divider,
      borderRadius: '4px',
      '&:hover': {
        backgroundColor: theme.palette.primary.main,
      },
    },
  };

  // Render Filter Form (Reused for both desktop sidebar and mobile bottom sheet)
  const renderFilterContent = () => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Categories Filter */}
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, letterSpacing: '0.04em' }}>
            Categories
          </Typography>
          {selectedCategoryIds.length > 0 && (
            <Typography
              variant="caption"
              onClick={handleSelectAllCategories}
              sx={{
                color: 'primary.main',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.75rem',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              Clear ({selectedCategoryIds.length})
            </Typography>
          )}
        </Box>
        <FormGroup sx={filterListScrollbar}>
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedCategoryIds.length === 0}
                onChange={handleSelectAllCategories}
                size="small"
                color="primary"
              />
            }
            label={
              <Typography variant="body2" sx={{ fontWeight: selectedCategoryIds.length === 0 ? 600 : 400 }}>
                All Categories
              </Typography>
            }
            sx={{ m: 0, py: 0.25 }}
          />
          {categories.map((cat) => {
            const isChecked = selectedCategoryIds.includes(cat.id);
            return (
              <FormControlLabel
                key={cat.id}
                control={
                  <Checkbox
                    checked={isChecked}
                    onChange={() => handleToggleCategory(cat.id)}
                    size="small"
                    color="primary"
                  />
                }
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: isChecked ? 600 : 400,
                        color: isChecked ? 'text.primary' : 'text.secondary',
                      }}
                    >
                      {cat.name}
                    </Typography>
                    {cat.productCount !== undefined && (
                      <Typography variant="caption" sx={{ color: 'text.secondary', ml: 1 }}>
                        ({cat.productCount})
                      </Typography>
                    )}
                  </Box>
                }
                sx={{
                  m: 0,
                  py: 0.25,
                  borderRadius: 1,
                  '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.06) },
                }}
              />
            );
          })}
        </FormGroup>
      </Box>

      <Divider />

      {/* Brands Filter */}
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, letterSpacing: '0.04em' }}>
            Brands
          </Typography>
          {selectedBrandIds.length > 0 && (
            <Typography
              variant="caption"
              onClick={handleSelectAllBrands}
              sx={{
                color: 'primary.main',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.75rem',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              Clear ({selectedBrandIds.length})
            </Typography>
          )}
        </Box>
        <FormGroup sx={filterListScrollbar}>
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedBrandIds.length === 0}
                onChange={handleSelectAllBrands}
                size="small"
                color="primary"
              />
            }
            label={
              <Typography variant="body2" sx={{ fontWeight: selectedBrandIds.length === 0 ? 600 : 400 }}>
                All Brands
              </Typography>
            }
            sx={{ m: 0, py: 0.25 }}
          />
          {brands.map((b) => {
            const isChecked = selectedBrandIds.includes(b.id);
            return (
              <FormControlLabel
                key={b.id}
                control={
                  <Checkbox
                    checked={isChecked}
                    onChange={() => handleToggleBrand(b.id)}
                    size="small"
                    color="primary"
                  />
                }
                label={
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: isChecked ? 600 : 400,
                      color: isChecked ? 'text.primary' : 'text.secondary',
                    }}
                  >
                    {b.name}
                  </Typography>
                }
                sx={{
                  m: 0,
                  py: 0.25,
                  borderRadius: 1,
                  '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.06) },
                }}
              />
            );
          })}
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
          onChange={(_, newValue) => setPriceRange(newValue)}
          valueLabelDisplay="auto"
          min={0}
          max={10000}
          step={100}
          color="primary"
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
              color="primary"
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
      <Container maxWidth="xl" sx={{ py: { xs: 2.5, sm: 4 } }}>
        {/* Breadcrumbs & Title */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
            HAUTE CATALOG
          </Typography>
          <Typography variant="h2" sx={{ color: 'text.primary' }}>
            All Luxury Products
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Showing {totalElements} exquisite beauty formulations
          </Typography>
        </Box>

        {/* Search, Sort, and Mobile Filter Toggle Controls */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: { xs: 1.25, sm: 2 },
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 3,
            p: { xs: 1.5, sm: 2 },
            backgroundColor: theme.palette.background.paper,
            borderRadius: 3,
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          {/* Debounced Search Field */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: theme.palette.subtle || theme.palette.background.default,
              borderRadius: '20px',
              height: 36,
              px: 1.75,
              width: { xs: '100%', sm: 'auto' },
              minWidth: { xs: 0, sm: 260, md: 300 },
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <SearchIcon sx={{ color: 'text.secondary', mr: 1, fontSize: 20 }} />
            <InputBase
              placeholder="Search products, shades, ingredients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ width: '100%', fontSize: '0.875rem', color: 'text.primary' }}
            />
            {searchTerm && (
              <IconButton size="small" onClick={() => setSearchTerm('')}>
                <ClearIcon sx={{ fontSize: 16 }} />
              </IconButton>
            )}
          </Box>

          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', width: { xs: '100%', sm: 'auto' } }}>
            {/* Mobile Filter Button */}
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={() => setMobileFilterOpen(true)}
              sx={{
                display: { xs: 'flex', md: 'none' },
                borderColor: theme.palette.divider,
                color: theme.palette.text.primary,
                flex: '1 1 0',
                minWidth: 0,
                whiteSpace: 'nowrap',
              }}
            >
              Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
            </Button>

            {/* Sort Dropdown */}
            <FormControl size="small" sx={{ minWidth: { xs: 0, sm: 175 }, flex: { xs: '1 1 0', sm: '0 0 auto' } }}>
              <Select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                sx={{
                  borderRadius: '20px',
                  height: 36,
                  backgroundColor: theme.palette.subtle || theme.palette.background.default,
                  fontSize: '0.825rem',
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
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center', mb: 3 }}>
            {searchTerm && (
              <Chip
                label={`Search: "${searchTerm}"`}
                onDelete={() => setSearchTerm('')}
                size="small"
                sx={{ backgroundColor: alpha(theme.palette.primary.main, 0.12), color: 'primary.main', fontWeight: 500 }}
              />
            )}
            {selectedCategoryIds.map((id) => {
              const cat = categories.find((c) => c.id === id);
              return (
                <Chip
                  key={`cat-${id}`}
                  label={`Category: ${cat ? cat.name : `ID: ${id}`}`}
                  onDelete={() => handleToggleCategory(id)}
                  size="small"
                  sx={{ backgroundColor: alpha(theme.palette.primary.main, 0.12), color: 'primary.main', fontWeight: 500 }}
                />
              );
            })}
            {selectedBrandIds.map((id) => {
              const b = brands.find((item) => item.id === id);
              return (
                <Chip
                  key={`brand-${id}`}
                  label={`Brand: ${b ? b.name : `ID: ${id}`}`}
                  onDelete={() => handleToggleBrand(id)}
                  size="small"
                  sx={{ backgroundColor: alpha(theme.palette.primary.main, 0.12), color: 'primary.main', fontWeight: 500 }}
                />
              );
            })}
            {(priceRange[0] > 0 || priceRange[1] < 10000) && (
              <Chip
                label={`Price: ${formatPrice(priceRange[0])} - ${formatPrice(priceRange[1])}`}
                onDelete={() => setPriceRange([0, 10000])}
                size="small"
                sx={{ backgroundColor: alpha(theme.palette.primary.main, 0.12), color: 'primary.main', fontWeight: 500 }}
              />
            )}
            {inStockOnly && (
              <Chip
                label="In Stock Only"
                onDelete={() => setInStockOnly(false)}
                size="small"
                sx={{ backgroundColor: alpha(theme.palette.primary.main, 0.12), color: 'primary.main', fontWeight: 500 }}
              />
            )}
            <Chip
              label="Clear All"
              onClick={handleClearFilters}
              size="small"
              variant="outlined"
              sx={{ borderColor: 'primary.main', color: 'primary.main', fontWeight: 600 }}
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
                border: `1px solid ${theme.palette.divider}`,
                backgroundColor: theme.palette.background.paper,
                position: 'sticky',
                top: 90,
              }}
            >
              <Typography variant="h5" sx={{ mb: 2 }}>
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
                  size={isMobile ? 'small' : 'large'}
                  siblingCount={isMobile ? 0 : 1}
                  boundaryCount={1}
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
