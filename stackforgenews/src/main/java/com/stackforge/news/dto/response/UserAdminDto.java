package com.stackforge.news.dto.response;

import java.time.OffsetDateTime;

public record UserAdminDto(
    Integer userId,
    String email,
    String fullName,
    String role,
    Integer preferredEditionId,
    OffsetDateTime createdAt
) {}