package com.roopmohol.product.service;

import com.roopmohol.brand.entity.Brand;
import com.roopmohol.brand.repository.BrandRepository;
import com.roopmohol.category.entity.Category;
import com.roopmohol.category.repository.CategoryRepository;
import com.roopmohol.category.service.CategoryServiceImpl;
import com.roopmohol.common.dto.PageResponse;
import com.roopmohol.common.exception.BadRequestException;
import com.roopmohol.common.exception.ResourceNotFoundException;
import com.roopmohol.product.dto.*;
import com.roopmohol.product.entity.Product;
import com.roopmohol.product.entity.ProductFeature;
import com.roopmohol.product.entity.ProductImage;
import com.roopmohol.product.entity.ProductVariant;
import com.roopmohol.product.repository.ProductFeatureRepository;
import com.roopmohol.product.repository.ProductImageRepository;
import com.roopmohol.product.repository.ProductRepository;
import com.roopmohol.product.repository.ProductVariantRepository;
import com.roopmohol.product.specification.ProductSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final ProductImageRepository productImageRepository;
    private final ProductVariantRepository productVariantRepository;
    private final ProductFeatureRepository productFeatureRepository;
    private final CategoryRepository categoryRepository;
    private final BrandRepository brandRepository;

    private Sort resolveSort(String sortKey) {
        if (sortKey == null || sortKey.isBlank()) {
            return Sort.by(Sort.Direction.DESC, "createdAt").and(Sort.by(Sort.Direction.DESC, "id"));
        }
        return switch (sortKey.trim().toLowerCase()) {
            case "nameasc" -> Sort.by(Sort.Direction.ASC, "name").and(Sort.by(Sort.Direction.ASC, "id"));
            case "namedesc" -> Sort.by(Sort.Direction.DESC, "name").and(Sort.by(Sort.Direction.ASC, "id"));
            case "skuasc" -> Sort.by(Sort.Direction.ASC, "sku").and(Sort.by(Sort.Direction.ASC, "id"));
            case "skudesc" -> Sort.by(Sort.Direction.DESC, "sku").and(Sort.by(Sort.Direction.ASC, "id"));
            case "priceasc" -> Sort.by(Sort.Direction.ASC, "price").and(Sort.by(Sort.Direction.ASC, "id"));
            case "pricedesc" -> Sort.by(Sort.Direction.DESC, "price").and(Sort.by(Sort.Direction.ASC, "id"));
            case "stockasc" -> Sort.by(Sort.Direction.ASC, "stockQuantity").and(Sort.by(Sort.Direction.ASC, "id"));
            case "stockdesc" -> Sort.by(Sort.Direction.DESC, "stockQuantity").and(Sort.by(Sort.Direction.ASC, "id"));
            case "activeasc" -> Sort.by(Sort.Direction.DESC, "isActive").and(Sort.by(Sort.Direction.ASC, "id"));
            case "activedesc" -> Sort.by(Sort.Direction.ASC, "isActive").and(Sort.by(Sort.Direction.ASC, "id"));
            case "bestseller" -> Sort.by(Sort.Direction.DESC, "isBestSeller").and(Sort.by(Sort.Direction.DESC, "createdAt")).and(Sort.by(Sort.Direction.DESC, "id"));
            case "newest" -> Sort.by(Sort.Direction.DESC, "createdAt").and(Sort.by(Sort.Direction.DESC, "id"));
            case "oldest" -> Sort.by(Sort.Direction.ASC, "createdAt").and(Sort.by(Sort.Direction.ASC, "id"));
            default -> Sort.by(Sort.Direction.DESC, "createdAt").and(Sort.by(Sort.Direction.DESC, "id"));
        };
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<ProductResponse> getPublicProducts(ProductFilterRequest filter) {
        int page = filter.getPage() != null && filter.getPage() >= 0 ? filter.getPage() : 0;
        int size = filter.getSize() != null && filter.getSize() > 0 ? Math.min(filter.getSize(), 100) : 20;

        Pageable pageable = PageRequest.of(page, size, resolveSort(filter.getSort()));
        Specification<Product> spec = ProductSpecification.filter(filter, true);

        Page<Product> productPage = productRepository.findAll(spec, pageable);
        return PageResponse.from(productPage.map(this::toResponse));
    }

    @Override
    @Transactional(readOnly = true)
    public ProductDetailResponse getProductBySlug(String slug) {
        Product product = productRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "slug", slug));
        return toDetailResponse(product);
    }

    @Override
    @Transactional(readOnly = true)
    public ProductDetailResponse getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));
        return toDetailResponse(product);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getFeaturedProducts() {
        return productRepository.findFeaturedProducts().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getTrendingProducts() {
        return productRepository.findTrendingProducts().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getBestSellers() {
        return productRepository.findBestSellerProducts().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getNewArrivals() {
        return productRepository.findNewArrivalProducts().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getRelatedProducts(Long categoryId, Long excludeProductId, int limit) {
        ProductFilterRequest filter = ProductFilterRequest.builder()
                .categoryId(categoryId)
                .page(0)
                .size(limit + 1)
                .build();
        Specification<Product> spec = ProductSpecification.filter(filter, true);
        Pageable pageable = PageRequest.of(0, limit + 1, Sort.by(Sort.Direction.DESC, "createdAt"));

        return productRepository.findAll(spec, pageable).getContent().stream()
                .filter(p -> !p.getId().equals(excludeProductId))
                .limit(limit)
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<ProductResponse> getAllProductsAdmin(ProductFilterRequest filter) {
        int page = filter.getPage() != null && filter.getPage() >= 0 ? filter.getPage() : 0;
        int size = filter.getSize() != null && filter.getSize() > 0 ? Math.min(filter.getSize(), 100) : 20;

        Pageable pageable = PageRequest.of(page, size, resolveSort(filter.getSort()));
        Specification<Product> spec = ProductSpecification.filter(filter, false);

        Page<Product> productPage = productRepository.findAll(spec, pageable);
        return PageResponse.from(productPage.map(this::toResponse));
    }

    @Override
    @Transactional
    public ProductDetailResponse createProduct(ProductRequest request) {
        String slug = (request.getSlug() != null && !request.getSlug().isBlank())
                ? CategoryServiceImpl.toSlug(request.getSlug())
                : CategoryServiceImpl.toSlug(request.getName());

        if (productRepository.existsBySlug(slug)) {
            slug = slug + "-" + System.currentTimeMillis() % 10000;
        }

        if (productRepository.existsBySku(request.getSku().trim())) {
            throw new BadRequestException("SKU already exists: " + request.getSku());
        }

        Category category = null;
        if (request.getCategoryId() != null) {
            category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category", "id", request.getCategoryId()));
        }

        Brand brand = null;
        if (request.getBrandId() != null) {
            brand = brandRepository.findById(request.getBrandId())
                    .orElseThrow(() -> new ResourceNotFoundException("Brand", "id", request.getBrandId()));
        }

        // Auto calculate discount percentage if original price present
        int discountPercentage = calculateDiscount(request.getPrice(), request.getOriginalPrice(), request.getDiscountPercentage());

        Product product = Product.builder()
                .name(request.getName().trim())
                .slug(slug)
                .sku(request.getSku().trim().toUpperCase())
                .brand(brand)
                .category(category)
                .shortDesc(request.getShortDesc())
                .description(request.getDescription())
                .price(request.getPrice())
                .originalPrice(request.getOriginalPrice())
                .discountPercentage(discountPercentage)
                .stockQuantity(request.getStockQuantity() != null ? request.getStockQuantity() : 0)
                .isFeatured(Boolean.TRUE.equals(request.getIsFeatured()))
                .isTrending(Boolean.TRUE.equals(request.getIsTrending()))
                .isNewArrival(Boolean.TRUE.equals(request.getIsNewArrival()))
                .isBestSeller(Boolean.TRUE.equals(request.getIsBestSeller()))
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .build();

        Product savedProduct = productRepository.save(product);

        // Save images
        saveImages(savedProduct, request.getImages());

        // Save variants
        saveVariants(savedProduct, request.getVariants());

        // Save features
        saveFeatures(savedProduct, request.getFeatures());

        return toDetailResponse(productRepository.findById(savedProduct.getId()).orElse(savedProduct));
    }

    @Override
    @Transactional
    public ProductDetailResponse updateProduct(Long id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));

        String slug = (request.getSlug() != null && !request.getSlug().isBlank())
                ? CategoryServiceImpl.toSlug(request.getSlug())
                : CategoryServiceImpl.toSlug(request.getName());

        if (productRepository.existsBySlugAndIdNot(slug, id)) {
            throw new BadRequestException("Another product already exists with slug: " + slug);
        }

        String sku = request.getSku().trim().toUpperCase();
        if (productRepository.existsBySkuAndIdNot(sku, id)) {
            throw new BadRequestException("Another product already exists with SKU: " + sku);
        }

        Category category = null;
        if (request.getCategoryId() != null) {
            category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category", "id", request.getCategoryId()));
        }

        Brand brand = null;
        if (request.getBrandId() != null) {
            brand = brandRepository.findById(request.getBrandId())
                    .orElseThrow(() -> new ResourceNotFoundException("Brand", "id", request.getBrandId()));
        }

        int discountPercentage = calculateDiscount(request.getPrice(), request.getOriginalPrice(), request.getDiscountPercentage());

        product.setName(request.getName().trim());
        product.setSlug(slug);
        product.setSku(sku);
        product.setBrand(brand);
        product.setCategory(category);
        product.setShortDesc(request.getShortDesc());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setOriginalPrice(request.getOriginalPrice());
        product.setDiscountPercentage(discountPercentage);
        if (request.getStockQuantity() != null) product.setStockQuantity(request.getStockQuantity());
        if (request.getIsFeatured() != null) product.setIsFeatured(request.getIsFeatured());
        if (request.getIsTrending() != null) product.setIsTrending(request.getIsTrending());
        if (request.getIsNewArrival() != null) product.setIsNewArrival(request.getIsNewArrival());
        if (request.getIsBestSeller() != null) product.setIsBestSeller(request.getIsBestSeller());
        if (request.getIsActive() != null) product.setIsActive(request.getIsActive());

        // Update relationships if provided
        if (request.getImages() != null) {
            productImageRepository.deleteByProductId(id);
            saveImages(product, request.getImages());
        }

        if (request.getVariants() != null) {
            productVariantRepository.deleteByProductId(id);
            saveVariants(product, request.getVariants());
        }

        if (request.getFeatures() != null) {
            productFeatureRepository.deleteByProductId(id);
            saveFeatures(product, request.getFeatures());
        }

        Product updated = productRepository.save(product);
        return toDetailResponse(productRepository.findById(updated.getId()).orElse(updated));
    }

    @Override
    @Transactional
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));
        productRepository.delete(product);
    }

    @Override
    @Transactional
    public void toggleProductActive(Long id, Boolean active) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));
        product.setIsActive(active);
        productRepository.save(product);
    }

    private int calculateDiscount(BigDecimal price, BigDecimal originalPrice, Integer explicitDiscount) {
        if (explicitDiscount != null && explicitDiscount > 0) {
            return explicitDiscount;
        }
        if (price != null && originalPrice != null && originalPrice.compareTo(price) > 0) {
            BigDecimal diff = originalPrice.subtract(price);
            return diff.multiply(BigDecimal.valueOf(100))
                    .divide(originalPrice, 0, RoundingMode.HALF_UP)
                    .intValue();
        }
        return 0;
    }

    private void saveImages(Product product, List<ProductImageDto> imageDtos) {
        if (imageDtos == null || imageDtos.isEmpty()) return;
        List<ProductImage> images = new ArrayList<>();
        boolean primaryAssigned = false;

        for (int i = 0; i < imageDtos.size(); i++) {
            ProductImageDto dto = imageDtos.get(i);
            boolean isPrimary = Boolean.TRUE.equals(dto.getIsPrimary()) || (!primaryAssigned && i == 0);
            if (isPrimary) primaryAssigned = true;

            images.add(ProductImage.builder()
                    .product(product)
                    .imageUrl(dto.getImageUrl())
                    .displayOrder(dto.getDisplayOrder() != null ? dto.getDisplayOrder() : i)
                    .isPrimary(isPrimary)
                    .build());
        }
        productImageRepository.saveAll(images);
    }

    private void saveVariants(Product product, List<ProductVariantDto> variantDtos) {
        if (variantDtos == null || variantDtos.isEmpty()) return;
        List<ProductVariant> variants = variantDtos.stream().map(dto -> ProductVariant.builder()
                .product(product)
                .variantName(dto.getVariantName())
                .variantValue(dto.getVariantValue())
                .price(dto.getPrice() != null ? dto.getPrice() : product.getPrice())
                .stockQuantity(dto.getStockQuantity() != null ? dto.getStockQuantity() : 0)
                .sku(dto.getSku())
                .isActive(dto.getIsActive() != null ? dto.getIsActive() : true)
                .build()).collect(Collectors.toList());
        productVariantRepository.saveAll(variants);
    }

    private void saveFeatures(Product product, List<ProductFeatureDto> featureDtos) {
        if (featureDtos == null || featureDtos.isEmpty()) return;
        List<ProductFeature> features = featureDtos.stream().map(dto -> ProductFeature.builder()
                .product(product)
                .featureType(dto.getFeatureType())
                .featureValue(dto.getFeatureValue())
                .displayOrder(dto.getDisplayOrder() != null ? dto.getDisplayOrder() : 0)
                .build()).collect(Collectors.toList());
        productFeatureRepository.saveAll(features);
    }

    private ProductResponse toResponse(Product product) {
        String primaryImage = null;
        String secondaryImage = null;

        if (product.getImages() != null && !product.getImages().isEmpty()) {
            for (ProductImage img : product.getImages()) {
                if (Boolean.TRUE.equals(img.getIsPrimary()) && primaryImage == null) {
                    primaryImage = img.getImageUrl();
                } else if (secondaryImage == null) {
                    secondaryImage = img.getImageUrl();
                }
            }
            if (primaryImage == null) {
                primaryImage = product.getImages().get(0).getImageUrl();
            }
        }

        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .slug(product.getSlug())
                .sku(product.getSku())
                .brandId(product.getBrand() != null ? product.getBrand().getId() : null)
                .brandName(product.getBrand() != null ? product.getBrand().getName() : null)
                .brandSlug(product.getBrand() != null ? product.getBrand().getSlug() : null)
                .categoryId(product.getCategory() != null ? product.getCategory().getId() : null)
                .categoryName(product.getCategory() != null ? product.getCategory().getName() : null)
                .categorySlug(product.getCategory() != null ? product.getCategory().getSlug() : null)
                .shortDesc(product.getShortDesc())
                .price(product.getPrice())
                .originalPrice(product.getOriginalPrice())
                .discountPercentage(product.getDiscountPercentage())
                .stockQuantity(product.getStockQuantity())
                .isFeatured(product.getIsFeatured())
                .isTrending(product.getIsTrending())
                .isNewArrival(product.getIsNewArrival())
                .isBestSeller(product.getIsBestSeller())
                .isActive(product.getIsActive())
                .primaryImageUrl(primaryImage)
                .secondaryImageUrl(secondaryImage)
                .createdAt(product.getCreatedAt())
                .updatedAt(product.getUpdatedAt())
                .build();
    }

    private ProductDetailResponse toDetailResponse(Product product) {
        List<ProductImageDto> imageDtos = (product.getImages() != null)
                ? product.getImages().stream().map(img -> ProductImageDto.builder()
                .id(img.getId())
                .imageUrl(img.getImageUrl())
                .displayOrder(img.getDisplayOrder())
                .isPrimary(img.getIsPrimary())
                .build()).collect(Collectors.toList())
                : new ArrayList<>();

        List<ProductVariantDto> variantDtos = (product.getVariants() != null)
                ? product.getVariants().stream().map(v -> ProductVariantDto.builder()
                .id(v.getId())
                .variantName(v.getVariantName())
                .variantValue(v.getVariantValue())
                .price(v.getPrice())
                .stockQuantity(v.getStockQuantity())
                .sku(v.getSku())
                .isActive(v.getIsActive())
                .build()).collect(Collectors.toList())
                : new ArrayList<>();

        List<ProductFeatureDto> featureDtos = (product.getFeatures() != null)
                ? product.getFeatures().stream().map(f -> ProductFeatureDto.builder()
                .id(f.getId())
                .featureType(f.getFeatureType())
                .featureValue(f.getFeatureValue())
                .displayOrder(f.getDisplayOrder())
                .build()).collect(Collectors.toList())
                : new ArrayList<>();

        return ProductDetailResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .slug(product.getSlug())
                .sku(product.getSku())
                .brandId(product.getBrand() != null ? product.getBrand().getId() : null)
                .brandName(product.getBrand() != null ? product.getBrand().getName() : null)
                .brandSlug(product.getBrand() != null ? product.getBrand().getSlug() : null)
                .brandLogoUrl(product.getBrand() != null ? product.getBrand().getLogoUrl() : null)
                .categoryId(product.getCategory() != null ? product.getCategory().getId() : null)
                .categoryName(product.getCategory() != null ? product.getCategory().getName() : null)
                .categorySlug(product.getCategory() != null ? product.getCategory().getSlug() : null)
                .shortDesc(product.getShortDesc())
                .description(product.getDescription())
                .price(product.getPrice())
                .originalPrice(product.getOriginalPrice())
                .discountPercentage(product.getDiscountPercentage())
                .stockQuantity(product.getStockQuantity())
                .isFeatured(product.getIsFeatured())
                .isTrending(product.getIsTrending())
                .isNewArrival(product.getIsNewArrival())
                .isBestSeller(product.getIsBestSeller())
                .isActive(product.getIsActive())
                .images(imageDtos)
                .variants(variantDtos)
                .features(featureDtos)
                .createdAt(product.getCreatedAt())
                .updatedAt(product.getUpdatedAt())
                .build();
    }
}
