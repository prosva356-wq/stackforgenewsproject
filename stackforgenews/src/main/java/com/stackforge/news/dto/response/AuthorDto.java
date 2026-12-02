package com.stackforge.news.dto.response;

public record AuthorDto(
    Integer authorId,
    String fullName,
    String roleTitle,
    String bio,
    String profileImageUrl,
    String profileImageKey
) {}