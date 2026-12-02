package com.stackforge.news.dto.response;

public record EditionDto(
    Integer editionId,
    String name,
    String regionCode
) {}