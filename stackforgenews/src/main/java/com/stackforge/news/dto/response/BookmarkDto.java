package com.stackforge.news.dto.response;

import java.time.OffsetDateTime;

public record BookmarkDto(
    Integer bookmarkId,
    Integer articleId,
    String articleTitle,
    String articleSlug,
    Integer episodeId,
    String episodeTitle,
    OffsetDateTime savedAt
) {}