package com.roopmohol.category.service;

import com.roopmohol.category.dto.CategoryRequest;
import com.roopmohol.category.dto.CategoryResponse;

import java.util.List;

public interface CategoryService {
    List<CategoryResponse> getPublicCategories();
    List<CategoryResponse> getCategoryTree();
    CategoryResponse getCategoryBySlug(String slug);
    CategoryResponse getCategoryById(Long id);
    
    // Admin
    List<CategoryResponse> getAllCategoriesAdmin();
    CategoryResponse createCategory(CategoryRequest request);
    CategoryResponse updateCategory(Long id, CategoryRequest request);
    void deleteCategory(Long id);
}
