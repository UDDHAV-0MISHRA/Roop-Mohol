package com.roopmohol.product.specification;

import com.roopmohol.product.dto.ProductFilterRequest;
import com.roopmohol.product.entity.Product;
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

            // Category filter
            if (request.getCategoryId() != null) {
                predicates.add(cb.equal(root.get("category").get("id"), request.getCategoryId()));
            } else if (request.getCategory() != null && !request.getCategory().trim().isEmpty()) {
                predicates.add(cb.equal(root.get("category").get("slug"), request.getCategory().trim()));
            }

            // Brand filter
            if (request.getBrandId() != null) {
                predicates.add(cb.equal(root.get("brand").get("id"), request.getBrandId()));
            } else if (request.getBrand() != null && !request.getBrand().trim().isEmpty()) {
                predicates.add(cb.equal(root.get("brand").get("slug"), request.getBrand().trim()));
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
