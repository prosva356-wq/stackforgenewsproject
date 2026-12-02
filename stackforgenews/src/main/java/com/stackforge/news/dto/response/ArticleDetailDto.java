package com.stackforge.news.dto.response;

import java.time.OffsetDateTime;
import java.util.Set;

public record ArticleDetailDto(
    Integer articleId,
    String title,
    String slug,
    String summary,
    String content,
    String contentType,
    String featuredImageUrl,
    String featuredImageKey,
    Boolean isTopStory,
    Boolean isBreaking,
    Integer categoryId,
    String categoryName,
    String categorySlug,
    Integer authorId,
    String authorName,
    String authorRoleTitle,
    OffsetDateTime publishedAt,
    String status,
    Set<String> editions,
    Set<String> tags
) {}