package com.stackforge.news.dto.response;

public record AuthResponse(
    String token,
    String email,
    String fullName,
    String role,
    Integer preferredEditionId
) {}