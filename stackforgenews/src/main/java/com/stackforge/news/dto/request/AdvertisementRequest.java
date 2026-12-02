package com.stackforge.news.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.OffsetDateTime;

public record AdvertisementRequest(
    @NotBlank String title,
    @NotBlank String advertiserName,
    @NotBlank String imageUrl,
    String imageS3Key,
    @NotBlank String targetUrl,
    @NotBlank String placement,
    Integer editionId,
    Integer categoryId,
    @NotNull OffsetDateTime startDate,
    @NotNull OffsetDateTime endDate,
    Boolean isActive
) {}