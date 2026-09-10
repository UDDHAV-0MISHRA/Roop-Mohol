package com.roopmohol.product.controller;

import com.roopmohol.common.dto.ApiResponse;
import com.roopmohol.common.dto.PageResponse;
import com.roopmohol.product.dto.ProductDetailResponse;
import com.roopmohol.product.dto.ProductFilterRequest;
import com.roopmohol.product.dto.ProductResponse;
import com.roopmohol.product.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<ProductResponse>>> getProducts(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String brand,
            @RequestParam(required = false) Long brandId,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) Boolean inStock,
            @RequestParam(required = false) Boolean featured,
            @RequestParam(required = false) Boolean trending,
            @RequestParam(required = false) Boolean newArrival,
            @RequestParam(required = false) Boolean bestSeller,
            @RequestParam(required = false) String sort,
            @RequestParam(defaultValue = "0") Integer page,
            @RequestParam(defaultValue = "20") Integer size
    ) {
        ProductFilterRequest filter = ProductFilterRequest.builder()
                .search(search)
                .category(category)
                .categoryId(categoryId)
                .brand(brand)
                .brandId(brandId)
                .minPrice(minPrice)
                .maxPrice(maxPrice)
                .inStock(inStock)
                .featured(featured)
                .trending(trending)
                .newArrival(newArrival)
                .bestSeller(bestSeller)
                .sort(sort)
                .page(page)
                .size(size)
                .build();

        return ResponseEntity.ok(ApiResponse.success(productService.getPublicProducts(filter), "Products retrieved successfully"));
    }

    @GetMapping("/slug/{slug}")
    public ResponseEntity<ApiResponse<ProductDetailResponse>> getProductBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(ApiResponse.success(productService.getProductBySlug(slug), "Product details retrieved"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ProductDetailResponse>> getProductById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(productService.getProductById(id), "Product details retrieved"));
    }

    @GetMapping("/featured")
    public ResponseEntity<ApiResponse<List<ProductResponse>>> getFeatured() {
        return ResponseEntity.ok(ApiResponse.success(productService.getFeaturedProducts(), "Featured products retrieved"));
    }

    @GetMapping("/trending")
    public ResponseEntity<ApiResponse<List<ProductResponse>>> getTrending() {
        return ResponseEntity.ok(ApiResponse.success(productService.getTrendingProducts(), "Trending products retrieved"));
    }

    @GetMapping("/best-sellers")
    public ResponseEntity<ApiResponse<List<ProductResponse>>> getBestSellers() {
        return ResponseEntity.ok(ApiResponse.success(productService.getBestSellers(), "Best selling products retrieved"));
    }

    @GetMapping("/new-arrivals")
    public ResponseEntity<ApiResponse<List<ProductResponse>>> getNewArrivals() {
        return ResponseEntity.ok(ApiResponse.success(productService.getNewArrivals(), "New arrival products retrieved"));
    }

    @GetMapping("/{id}/related")
    public ResponseEntity<ApiResponse<List<ProductResponse>>> getRelated(
            @PathVariable Long id,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(defaultValue = "4") Integer limit
    ) {
        return ResponseEntity.ok(ApiResponse.success(productService.getRelatedProducts(categoryId, id, limit), "Related products retrieved"));
    }
}
