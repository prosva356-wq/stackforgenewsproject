package com.stackforge.news.dto.request;

import jakarta.validation.constraints.NotBlank;

public record PodcastRequest(
    @NotBlank String showTitle,
    String description,
    String coverImageUrl,
    String coverImageKey
) {}