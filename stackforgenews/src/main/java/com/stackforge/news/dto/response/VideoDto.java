package com.stackforge.news.dto.response;

import java.time.OffsetDateTime;

public record VideoDto(
    Integer videoId,
    String title,
    String videoUrl,
    String videoS3Key,
    String thumbnailUrl,
    String thumbnailS3Key,
    Integer durationSeconds,
    String videoType,
    Integer categoryId,
    String categoryName,
    OffsetDateTime publishedAt
) {}