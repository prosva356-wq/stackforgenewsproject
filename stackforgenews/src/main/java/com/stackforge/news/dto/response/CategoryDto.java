package com.stackforge.news.dto.response;

public record CategoryDto(
    Integer categoryId,
    String name,
    String slug,
    Integer parentCategoryId
) {}