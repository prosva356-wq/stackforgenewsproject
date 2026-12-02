package com.stackforge.news.dto.response;

public record TagDto(
    Integer tagId,
    String name,
    Boolean isTrending
) {}