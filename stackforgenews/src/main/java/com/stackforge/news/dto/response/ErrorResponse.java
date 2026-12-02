package com.stackforge.news.dto.response;

import java.time.OffsetDateTime;

public record ErrorResponse(
    int status,
    String message,
    OffsetDateTime timestamp
) {}