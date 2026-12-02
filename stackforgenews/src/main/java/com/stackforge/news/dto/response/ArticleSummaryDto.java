package com.stackforge.news.dto.response;

import java.time.OffsetDateTime;
import java.util.Set;

public record ArticleSummaryDto(
    Integer articleId,
    String title,
    String slug,
    String summary,
    String contentType,
    String featuredImageUrl,
    Boolean isTopStory,
    Boolean isBreaking,
    String categoryName,
    String categorySlug,
    String authorName,
    OffsetDateTime publishedAt,
    String status,
    Set<String> editions,
    Set<String> tags
) {}