package com.stackforge.news.mapper;

import com.stackforge.news.dto.response.PodcastDto;
import com.stackforge.news.dto.response.PodcastEpisodeDto;
import com.stackforge.news.entity.Podcast;
import com.stackforge.news.entity.PodcastEpisode;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class PodcastMapper {

    public PodcastDto toDto(Podcast podcast) {
        List<PodcastEpisodeDto> episodes = podcast.getEpisodes().stream()
                .map(this::toEpisodeDto)
                .toList();
        return new PodcastDto(
            podcast.getPodcastId(),
            podcast.getShowTitle(),
            podcast.getDescription(),
            podcast.getCoverImageUrl(),
            podcast.getCoverImageKey(),
            episodes
        );
    }

    public PodcastEpisodeDto toEpisodeDto(PodcastEpisode ep) {
        return new PodcastEpisodeDto(
            ep.getEpisodeId(),
            ep.getPodcast().getPodcastId(),
            ep.getTitle(),
            ep.getAudioUrl(),
            ep.getAudioS3Key(),
            ep.getDurationMinutes(),
            ep.getPublishedAt()
        );
    }
}