package com.stackforge.news.dto.request;

import jakarta.validation.constraints.NotBlank;

public record AuthorRequest(
    @NotBlank String fullName,
    @NotBlank String roleTitle,
    String bio,
    String profileImageUrl,
    String profileImageKey
) {}