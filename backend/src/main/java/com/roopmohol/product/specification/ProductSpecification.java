package com.roopmohol.product.specification;

import com.roopmohol.product.dto.ProductFilterRequest;
import com.roopmohol.product.entity.Product;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;

public class ProductSpecification {

    public static Specification<Product> filter(ProductFilterRequest request, Boolean activeOnly) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (Boolean.TRUE.equals(activeOnly)) {
                predicates.add(cb.isTrue(root.get("isActive")));
            }

            // Search keyword
            if (request.getSearch() != null && !request.getSearch().trim().isEmpty()) {
                String term = "%" + request.getSearch().trim().toLowerCase() + "%";
                Predicate nameLike = cb.like(cb.lower(root.get("name")), term);
                Predicate descLike = cb.like(cb.lower(root.get("description")), term);
                Predicate skuLike = cb.like(cb.lower(root.get("sku")), term);
                predicates.add(cb.or(nameLike, descLike, skuLike));
            }

            // Category filter by ID (primary)
            List<Long> categoryIds = new ArrayList<>();
            if (request.getCategoryIds() != null) {
                categoryIds.addAll(request.getCategoryIds());
            }
            if (request.getCategoryId() != null && !categoryIds.contains(request.getCategoryId())) {
                categoryIds.add(request.getCategoryId());
            }

            if (!categoryIds.isEmpty()) {
                if (categoryIds.size() == 1) {
                    predicates.add(cb.equal(root.get("category").get("id"), categoryIds.get(0)));
                } else {
                    CriteriaBuilder.In<Long> in = cb.in(root.get("category").get("id"));
                    for (Long id : categoryIds) {
                        in.value(id);
                    }
                    predicates.add(in);
                }
            } else {
                // Fallback to Category slugs
                List<String> categorySlugs = new ArrayList<>();
                if (request.getCategories() != null) {
                    for (String c : request.getCategories()) {
                        if (c != null && !c.trim().isEmpty()) {
                            for (String part : c.split(",")) {
                                String trimmed = part.trim();
                                if (!trimmed.isEmpty() && !categorySlugs.contains(trimmed)) {
                                    categorySlugs.add(trimmed);
                                }
                            }
                        }
                    }
                }
                if (request.getCategory() != null && !request.getCategory().trim().isEmpty()) {
                    for (String part : request.getCategory().split(",")) {
                        String trimmed = part.trim();
                        if (!trimmed.isEmpty() && !categorySlugs.contains(trimmed)) {
                            categorySlugs.add(trimmed);
                        }
                    }
                }
                if (!categorySlugs.isEmpty()) {
                    if (categorySlugs.size() == 1) {
                        predicates.add(cb.equal(root.get("category").get("slug"), categorySlugs.get(0)));
                    } else {
                        CriteriaBuilder.In<String> in = cb.in(root.get("category").get("slug"));
                        for (String slug : categorySlugs) {
                            in.value(slug);
                        }
                        predicates.add(in);
                    }
                }
            }

            // Brand filter by ID (primary)
            List<Long> brandIds = new ArrayList<>();
            if (request.getBrandIds() != null) {
                brandIds.addAll(request.getBrandIds());
            }
            if (request.getBrandId() != null && !brandIds.contains(request.getBrandId())) {
                brandIds.add(request.getBrandId());
            }

            if (!brandIds.isEmpty()) {
                if (brandIds.size() == 1) {
                    predicates.add(cb.equal(root.get("brand").get("id"), brandIds.get(0)));
                } else {
                    CriteriaBuilder.In<Long> in = cb.in(root.get("brand").get("id"));
                    for (Long id : brandIds) {
                        in.value(id);
                    }
                    predicates.add(in);
                }
            } else {
                // Fallback to Brand slugs
                List<String> brandSlugs = new ArrayList<>();
                if (request.getBrands() != null) {
                    for (String b : request.getBrands()) {
                        if (b != null && !b.trim().isEmpty()) {
                            for (String part : b.split(",")) {
                                String trimmed = part.trim();
                                if (!trimmed.isEmpty() && !brandSlugs.contains(trimmed)) {
                                    brandSlugs.add(trimmed);
                                }
                            }
                        }
                    }
                }
                if (request.getBrand() != null && !request.getBrand().trim().isEmpty()) {
                    for (String part : request.getBrand().split(",")) {
                        String trimmed = part.trim();
                        if (!trimmed.isEmpty() && !brandSlugs.contains(trimmed)) {
                            brandSlugs.add(trimmed);
                        }
                    }
                }
                if (!brandSlugs.isEmpty()) {
                    if (brandSlugs.size() == 1) {
                        predicates.add(cb.equal(root.get("brand").get("slug"), brandSlugs.get(0)));
                    } else {
                        CriteriaBuilder.In<String> in = cb.in(root.get("brand").get("slug"));
                        for (String slug : brandSlugs) {
                            in.value(slug);
                        }
                        predicates.add(in);
                    }
                }
            }

            // Price range
            if (request.getMinPrice() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("price"), request.getMinPrice()));
            }
            if (request.getMaxPrice() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("price"), request.getMaxPrice()));
            }

            // In Stock
            if (Boolean.TRUE.equals(request.getInStock())) {
                predicates.add(cb.greaterThan(root.get("stockQuantity"), 0));
            }

            // Flags
            if (Boolean.TRUE.equals(request.getFeatured())) {
                predicates.add(cb.isTrue(root.get("isFeatured")));
            }
            if (Boolean.TRUE.equals(request.getTrending())) {
                predicates.add(cb.isTrue(root.get("isTrending")));
            }
            if (Boolean.TRUE.equals(request.getNewArrival())) {
                predicates.add(cb.isTrue(root.get("isNewArrival")));
            }
            if (Boolean.TRUE.equals(request.getBestSeller())) {
                predicates.add(cb.isTrue(root.get("isBestSeller")));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
