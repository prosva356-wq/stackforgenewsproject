package com.stackforge.news.repository;

import com.stackforge.news.entity.PodcastEpisode;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PodcastEpisodeRepository extends JpaRepository<PodcastEpisode, Integer> {
    List<PodcastEpisode> findByPodcastPodcastIdOrderByPublishedAtDesc(Integer podcastId);
}