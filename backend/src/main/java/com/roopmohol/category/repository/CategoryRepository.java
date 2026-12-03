package com.roopmohol.category.repository;

import com.roopmohol.category.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
    Optional<Category> findBySlug(String slug);
    List<Category> findByIsActiveTrueOrderByDisplayOrderAscIdAsc();
    List<Category> findByParentIsNullAndIsActiveTrueOrderByDisplayOrderAscIdAsc();
    List<Category> findAllByOrderByDisplayOrderAscIdAsc();
    List<Category> findAllByOrderByDisplayOrderAsc();
    boolean existsBySlug(String slug);
    boolean existsBySlugAndIdNot(String slug, Long id);
}
