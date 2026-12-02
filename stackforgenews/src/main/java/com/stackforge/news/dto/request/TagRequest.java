package com.stackforge.news.dto.request;

import jakarta.validation.constraints.NotBlank;

public record TagRequest(
    @NotBlank String name,
    Boolean isTrending
) {}