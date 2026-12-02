package com.stackforge.news.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record VideoRequest(
    @NotBlank String title,
    @NotBlank String videoUrl,
    String videoS3Key,
    String thumbnailUrl,
    String thumbnailS3Key,
    @NotNull @Positive Integer durationSeconds,
    String videoType,
    @NotNull Integer categoryId
) {}