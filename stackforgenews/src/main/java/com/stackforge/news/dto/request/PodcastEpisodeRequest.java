package com.stackforge.news.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record PodcastEpisodeRequest(
    @NotBlank String title,
    @NotBlank String audioUrl,
    String audioS3Key,
    @NotNull @Positive Integer durationMinutes
) {}