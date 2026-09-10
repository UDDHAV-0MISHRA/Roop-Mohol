package com.roopmohol.product.service;

import com.roopmohol.common.dto.PageResponse;
import com.roopmohol.product.dto.ProductDetailResponse;
import com.roopmohol.product.dto.ProductFilterRequest;
import com.roopmohol.product.dto.ProductRequest;
import com.roopmohol.product.dto.ProductResponse;

import java.util.List;

public interface ProductService {
    PageResponse<ProductResponse> getPublicProducts(ProductFilterRequest filter);
    ProductDetailResponse getProductBySlug(String slug);
    ProductDetailResponse getProductById(Long id);
    List<ProductResponse> getFeaturedProducts();
    List<ProductResponse> getTrendingProducts();
    List<ProductResponse> getBestSellers();
    List<ProductResponse> getNewArrivals();
    List<ProductResponse> getRelatedProducts(Long categoryId, Long excludeProductId, int limit);

    // Admin
    PageResponse<ProductResponse> getAllProductsAdmin(ProductFilterRequest filter);
    ProductDetailResponse createProduct(ProductRequest request);
    ProductDetailResponse updateProduct(Long id, ProductRequest request);
    void deleteProduct(Long id);
    void toggleProductActive(Long id, Boolean active);
}
