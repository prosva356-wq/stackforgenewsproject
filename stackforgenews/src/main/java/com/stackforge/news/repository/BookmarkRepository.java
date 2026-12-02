package com.stackforge.news.repository;

import com.stackforge.news.entity.Bookmark;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BookmarkRepository extends JpaRepository<Bookmark, Integer> {
    List<Bookmark> findByUserUserIdOrderBySavedAtDesc(Integer userId);
    Optional<Bookmark> findByUserUserIdAndArticleArticleId(Integer userId, Integer articleId);
    Optional<Bookmark> findByUserUserIdAndEpisodeEpisodeId(Integer userId, Integer episodeId);
}