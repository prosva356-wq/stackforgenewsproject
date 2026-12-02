package com.stackforge.news.dto.response;

import java.util.List;

public record PodcastDto(
    Integer podcastId,
    String showTitle,
    String description,
    String coverImageUrl,
    String coverImageKey,
    List<PodcastEpisodeDto> episodes
) {}