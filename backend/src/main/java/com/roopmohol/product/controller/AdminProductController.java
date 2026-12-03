package com.roopmohol.product.controller;

import com.roopmohol.common.dto.ApiResponse;
import com.roopmohol.common.dto.PageResponse;
import com.roopmohol.product.dto.ProductDetailResponse;
import com.roopmohol.product.dto.ProductFilterRequest;
import com.roopmohol.product.dto.ProductRequest;
import com.roopmohol.product.dto.ProductResponse;
import com.roopmohol.product.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin/products")
@RequiredArgsConstructor
public class AdminProductController {

    private final ProductService productService;

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<ProductResponse>>> getAllProducts(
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

        return ResponseEntity.ok(ApiResponse.success(productService.getAllProductsAdmin(filter), "Admin products retrieved successfully"));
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

    @PostMapping
    public ResponseEntity<ApiResponse<ProductDetailResponse>> createProduct(@Valid @RequestBody ProductRequest request) {
        ProductDetailResponse response = productService.createProduct(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(response, "Product created successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ProductDetailResponse>> updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody ProductRequest request
    ) {
        ProductDetailResponse response = productService.updateProduct(id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Product updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Product deleted successfully"));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Void>> toggleProductStatus(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> statusUpdate
    ) {
        Boolean isActive = statusUpdate.getOrDefault("isActive", true);
        productService.toggleProductActive(id, isActive);
        return ResponseEntity.ok(ApiResponse.success(null, "Product status updated"));
    }
}
