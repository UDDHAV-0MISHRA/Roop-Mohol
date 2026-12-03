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
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<ProductResponse>>> getProducts(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) List<String> category,
            @RequestParam(required = false) List<String> categories,
            @RequestParam(required = false) List<String> categoryId,
            @RequestParam(required = false) List<String> categoryIds,
            @RequestParam(required = false) List<String> brand,
            @RequestParam(required = false) List<String> brands,
            @RequestParam(required = false) List<String> brandId,
            @RequestParam(required = false) List<String> brandIds,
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
        List<Long> resolvedCategoryIds = parseLongIds(categoryId, categoryIds, category, categories);
        List<String> resolvedCategorySlugs = parseSlugs(category, categories);

        List<Long> resolvedBrandIds = parseLongIds(brandId, brandIds, brand, brands);
        List<String> resolvedBrandSlugs = parseSlugs(brand, brands);

        ProductFilterRequest filter = ProductFilterRequest.builder()
                .search(search)
                .categoryIds(resolvedCategoryIds.isEmpty() ? null : resolvedCategoryIds)
                .categories(resolvedCategorySlugs.isEmpty() ? null : resolvedCategorySlugs)
                .brandIds(resolvedBrandIds.isEmpty() ? null : resolvedBrandIds)
                .brands(resolvedBrandSlugs.isEmpty() ? null : resolvedBrandSlugs)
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

    @SafeVarargs
    private List<Long> parseLongIds(List<String>... lists) {
        List<Long> result = new ArrayList<>();
        if (lists == null) return result;
        for (List<String> list : lists) {
            if (list == null) continue;
            for (String item : list) {
                if (item == null) continue;
                for (String part : item.split(",")) {
                    String trimmed = part.trim();
                    if (!trimmed.isEmpty()) {
                        try {
                            Long val = Long.parseLong(trimmed);
                            if (!result.contains(val)) {
                                result.add(val);
                            }
                        } catch (NumberFormatException ignored) {
                        }
                    }
                }
            }
        }
        return result;
    }

    @SafeVarargs
    private List<String> parseSlugs(List<String>... lists) {
        List<String> result = new ArrayList<>();
        if (lists == null) return result;
        for (List<String> list : lists) {
            if (list == null) continue;
            for (String item : list) {
                if (item == null) continue;
                for (String part : item.split(",")) {
                    String trimmed = part.trim();
                    if (!trimmed.isEmpty()) {
                        try {
                            Long.parseLong(trimmed);
                        } catch (NumberFormatException e) {
                            if (!result.contains(trimmed)) {
                                result.add(trimmed);
                            }
                        }
                    }
                }
            }
        }
        return result;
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
