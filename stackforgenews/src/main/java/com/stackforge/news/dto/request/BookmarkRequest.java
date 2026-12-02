package com.stackforge.news.dto.request;

public record BookmarkRequest(
    Integer articleId,
    Integer episodeId
) {}