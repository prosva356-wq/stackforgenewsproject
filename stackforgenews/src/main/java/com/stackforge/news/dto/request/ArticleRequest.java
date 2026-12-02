package com.stackforge.news.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.Set;

public record ArticleRequest(
    @NotBlank String title,
    @NotBlank String slug,
    @NotBlank String summary,
    @NotBlank String content,
    String contentType,
    String featuredImageUrl,
    String featuredImageKey,
    Boolean isTopStory,
    Boolean isBreaking,
    @NotNull Integer categoryId,
    @NotNull Integer authorId,
    String status,
    Set<Integer> editionIds,
    Set<String> tagNames
) {}