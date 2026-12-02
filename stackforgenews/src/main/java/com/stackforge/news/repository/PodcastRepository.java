package com.stackforge.news.repository;

import com.stackforge.news.entity.Podcast;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PodcastRepository extends JpaRepository<Podcast, Integer> {
}