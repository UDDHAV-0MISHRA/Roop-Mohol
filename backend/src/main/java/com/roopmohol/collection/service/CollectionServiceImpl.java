package com.roopmohol.collection.service;

import com.roopmohol.category.service.CategoryServiceImpl;
import com.roopmohol.collection.dto.CollectionDetailResponse;
import com.roopmohol.collection.dto.CollectionRequest;
import com.roopmohol.collection.dto.CollectionResponse;
import com.roopmohol.collection.entity.Collection;
import com.roopmohol.collection.entity.CollectionProduct;
import com.roopmohol.collection.repository.CollectionProductRepository;
import com.roopmohol.collection.repository.CollectionRepository;
import com.roopmohol.common.exception.BadRequestException;
import com.roopmohol.common.exception.ResourceNotFoundException;
import com.roopmohol.product.dto.ProductResponse;
import com.roopmohol.product.entity.Product;
import com.roopmohol.product.entity.ProductImage;
import com.roopmohol.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CollectionServiceImpl implements CollectionService {

    private final CollectionRepository collectionRepository;
    private final CollectionProductRepository collectionProductRepository;
    private final ProductRepository productRepository;

    @Override
    @Transactional(readOnly = true)
    public List<CollectionResponse> getPublicCollections() {
        return collectionRepository.findByIsActiveTrueOrderByDisplayOrderAsc()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public CollectionDetailResponse getCollectionBySlug(String slug) {
        Collection collection = collectionRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Collection", "slug", slug));
        return toDetailResponse(collection);
    }

    @Override
    @Transactional(readOnly = true)
    public CollectionDetailResponse getCollectionById(Long id) {
        Collection collection = collectionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Collection", "id", id));
        return toDetailResponse(collection);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CollectionResponse> getAllCollectionsAdmin() {
        return collectionRepository.findAllByOrderByDisplayOrderAscIdAsc()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public CollectionDetailResponse createCollection(CollectionRequest request) {
        String slug = (request.getSlug() != null && !request.getSlug().isBlank())
                ? CategoryServiceImpl.toSlug(request.getSlug())
                : CategoryServiceImpl.toSlug(request.getName());

        if (collectionRepository.existsBySlug(slug)) {
            slug = slug + "-" + System.currentTimeMillis() % 10000;
        }

        Collection collection = Collection.builder()
                .name(request.getName().trim())
                .slug(slug)
                .description(request.getDescription())
                .bannerImageUrl(request.getBannerImageUrl())
                .displayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : 0)
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .build();

        Collection saved = collectionRepository.save(collection);
        syncCollectionProducts(saved, request.getProductIds());

        return toDetailResponse(collectionRepository.findById(saved.getId()).orElse(saved));
    }

    @Override
    @Transactional
    public CollectionDetailResponse updateCollection(Long id, CollectionRequest request) {
        Collection collection = collectionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Collection", "id", id));

        String slug = (request.getSlug() != null && !request.getSlug().isBlank())
                ? CategoryServiceImpl.toSlug(request.getSlug())
                : CategoryServiceImpl.toSlug(request.getName());

        if (collectionRepository.existsBySlugAndIdNot(slug, id)) {
            throw new BadRequestException("Another collection already exists with slug: " + slug);
        }

        collection.setName(request.getName().trim());
        collection.setSlug(slug);
        collection.setDescription(request.getDescription());
        collection.setBannerImageUrl(request.getBannerImageUrl());
        if (request.getDisplayOrder() != null) collection.setDisplayOrder(request.getDisplayOrder());
        if (request.getIsActive() != null) collection.setIsActive(request.getIsActive());

        Collection updated = collectionRepository.save(collection);
        if (request.getProductIds() != null) {
            collectionProductRepository.deleteByCollectionId(id);
            syncCollectionProducts(updated, request.getProductIds());
        }

        return toDetailResponse(collectionRepository.findById(updated.getId()).orElse(updated));
    }

    @Override
    @Transactional
    public void deleteCollection(Long id) {
        Collection collection = collectionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Collection", "id", id));
        collectionRepository.delete(collection);
    }

    private void syncCollectionProducts(Collection collection, List<Long> productIds) {
        if (productIds == null || productIds.isEmpty()) return;
        List<CollectionProduct> items = new ArrayList<>();
        for (int i = 0; i < productIds.size(); i++) {
            Long pId = productIds.get(i);
            Product product = productRepository.findById(pId).orElse(null);
            if (product != null) {
                items.add(CollectionProduct.builder()
                        .collection(collection)
                        .product(product)
                        .displayOrder(i)
                        .build());
            }
        }
        collectionProductRepository.saveAll(items);
    }

    private CollectionResponse toResponse(Collection collection) {
        return CollectionResponse.builder()
                .id(collection.getId())
                .name(collection.getName())
                .slug(collection.getSlug())
                .description(collection.getDescription())
                .bannerImageUrl(collection.getBannerImageUrl())
                .displayOrder(collection.getDisplayOrder())
                .isActive(collection.getIsActive())
                .productCount(collection.getCollectionProducts() != null ? collection.getCollectionProducts().size() : 0)
                .createdAt(collection.getCreatedAt())
                .updatedAt(collection.getUpdatedAt())
                .build();
    }

    private CollectionDetailResponse toDetailResponse(Collection collection) {
        List<ProductResponse> products = new ArrayList<>();
        if (collection.getCollectionProducts() != null) {
            products = collection.getCollectionProducts().stream()
                    .map(CollectionProduct::getProduct)
                    .filter(p -> p != null && Boolean.TRUE.equals(p.getIsActive()))
                    .map(this::toProductResponse)
                    .collect(Collectors.toList());
        }

        return CollectionDetailResponse.builder()
                .id(collection.getId())
                .name(collection.getName())
                .slug(collection.getSlug())
                .description(collection.getDescription())
                .bannerImageUrl(collection.getBannerImageUrl())
                .displayOrder(collection.getDisplayOrder())
                .isActive(collection.getIsActive())
                .products(products)
                .createdAt(collection.getCreatedAt())
                .updatedAt(collection.getUpdatedAt())
                .build();
    }

    private ProductResponse toProductResponse(Product product) {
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
}
