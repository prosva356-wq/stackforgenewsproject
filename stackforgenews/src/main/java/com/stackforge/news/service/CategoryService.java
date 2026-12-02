package com.stackforge.news.service;

import com.stackforge.news.dto.request.CategoryRequest;
import com.stackforge.news.dto.response.CategoryDto;
import com.stackforge.news.entity.Category;
import com.stackforge.news.exception.ResourceNotFoundException;
import com.stackforge.news.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Transactional(readOnly = true)
    public List<CategoryDto> getAll() {
        return categoryRepository.findAll().stream().map(this::toDto).toList();
    }

    @Transactional
    public CategoryDto create(CategoryRequest request) {
        Category category = new Category();
        category.setName(request.name());
        category.setSlug(request.slug());
        if (request.parentCategoryId() != null) {
            category.setParentCategory(categoryRepository.findById(request.parentCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Parent category not found")));
        }
        return toDto(categoryRepository.save(category));
    }

    @Transactional
    public CategoryDto update(Integer id, CategoryRequest request) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
        category.setName(request.name());
        category.setSlug(request.slug());
        if (request.parentCategoryId() != null) {
            category.setParentCategory(categoryRepository.findById(request.parentCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Parent category not found")));
        } else {
            category.setParentCategory(null);
        }
        return toDto(categoryRepository.save(category));
    }

    @Transactional
    public void delete(Integer id) {
        if (!categoryRepository.existsById(id)) {
            throw new ResourceNotFoundException("Category not found: " + id);
        }
        categoryRepository.deleteById(id);
    }

    private CategoryDto toDto(Category c) {
        return new CategoryDto(
            c.getCategoryId(),
            c.getName(),
            c.getSlug(),
            c.getParentCategory() != null ? c.getParentCategory().getCategoryId() : null
        );
    }
}