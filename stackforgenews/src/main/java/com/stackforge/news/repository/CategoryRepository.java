package com.stackforge.news.repository;

import com.stackforge.news.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CategoryRepository extends JpaRepository<Category, Integer> {
    Optional<Category> findBySlug(String slug);
    List<Category> findByParentCategoryIsNull();
    List<Category> findByParentCategoryCategoryId(Integer parentId);
}