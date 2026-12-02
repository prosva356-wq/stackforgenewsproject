package com.stackforge.news.repository;

import com.stackforge.news.entity.VideoShort;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VideoShortRepository extends JpaRepository<VideoShort, Integer> {
    Page<VideoShort> findByVideoTypeOrderByPublishedAtDesc(String videoType, Pageable pageable);
    Page<VideoShort> findByCategoryCategoryIdOrderByPublishedAtDesc(Integer categoryId, Pageable pageable);
    Page<VideoShort> findAllByOrderByPublishedAtDesc(Pageable pageable);
}