package com.stackforge.news.dto.request;

import jakarta.validation.constraints.NotBlank;

public record CategoryRequest(
    @NotBlank String name,
    @NotBlank String slug,
    Integer parentCategoryId
) {}