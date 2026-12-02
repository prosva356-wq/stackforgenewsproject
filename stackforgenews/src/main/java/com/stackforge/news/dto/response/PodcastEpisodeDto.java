package com.stackforge.news.dto.response;

import java.time.OffsetDateTime;

public record PodcastEpisodeDto(
    Integer episodeId,
    Integer podcastId,
    String title,
    String audioUrl,
    String audioS3Key,
    Integer durationMinutes,
    OffsetDateTime publishedAt
) {}