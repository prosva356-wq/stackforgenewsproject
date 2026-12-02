package com.stackforge.news.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record NewsletterRequest(
    @NotBlank @Email String email,
    @NotBlank String newsletterType
) {}