package com.stackforge.news.dto.response;

import java.time.OffsetDateTime;

public record AdvertisementDto(
    Integer adId,
    String title,
    String advertiserName,
    String imageUrl,
    String imageS3Key,
    String targetUrl,
    String placement,
    Integer editionId,
    Integer categoryId,
    OffsetDateTime startDate,
    OffsetDateTime endDate,
    Boolean isActive,
    Long impressionsCount,
    Long clicksCount
) {}