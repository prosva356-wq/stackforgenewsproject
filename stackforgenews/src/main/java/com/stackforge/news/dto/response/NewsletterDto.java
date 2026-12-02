package com.stackforge.news.dto.response;

import java.time.OffsetDateTime;

public record NewsletterDto(
    Integer subscriptionId,
    String email,
    String newsletterType,
    OffsetDateTime subscribedAt
) {}