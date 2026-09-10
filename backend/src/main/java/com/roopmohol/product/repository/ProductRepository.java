package com.roopmohol.product.repository;

import com.roopmohol.product.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {
    Optional<Product> findBySlug(String slug);
    Optional<Product> findBySku(String sku);
    boolean existsBySlug(String slug);
    boolean existsBySlugAndIdNot(String slug, Long id);
    boolean existsBySku(String sku);
    boolean existsBySkuAndIdNot(String sku, Long id);

    long countByIsActiveTrue();
    long countByStockQuantityLessThanEqual(int threshold);

    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.isFeatured = true ORDER BY p.createdAt DESC")
    List<Product> findFeaturedProducts();

    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.isTrending = true ORDER BY p.createdAt DESC")
    List<Product> findTrendingProducts();

    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.isBestSeller = true ORDER BY p.createdAt DESC")
    List<Product> findBestSellerProducts();

    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.isNewArrival = true ORDER BY p.createdAt DESC")
    List<Product> findNewArrivalProducts();
}
