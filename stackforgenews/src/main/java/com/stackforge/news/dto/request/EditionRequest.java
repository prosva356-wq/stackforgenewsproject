package com.stackforge.news.dto.request;

import jakarta.validation.constraints.NotBlank;

public record EditionRequest(
    @NotBlank String name,
    @NotBlank String regionCode
) {}