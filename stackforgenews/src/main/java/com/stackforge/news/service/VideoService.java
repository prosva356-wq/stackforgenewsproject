package com.stackforge.news.service;

import com.stackforge.news.dto.request.VideoRequest;
import com.stackforge.news.dto.response.VideoDto;
import com.stackforge.news.entity.Category;
import com.stackforge.news.entity.VideoShort;
import com.stackforge.news.exception.ResourceNotFoundException;
import com.stackforge.news.repository.CategoryRepository;
import com.stackforge.news.repository.VideoShortRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class VideoService {

    private final VideoShortRepository videoShortRepository;
    private final CategoryRepository categoryRepository;
    private final S3StorageService s3StorageService;

    public VideoService(
            VideoShortRepository videoShortRepository,
            CategoryRepository categoryRepository,
            S3StorageService s3StorageService) {
        this.videoShortRepository = videoShortRepository;
        this.categoryRepository = categoryRepository;
        this.s3StorageService = s3StorageService;
    }

    @Transactional(readOnly = true)
    public Page<VideoDto> getVideos(String videoType, Pageable pageable) {
        Page<VideoShort> page = (videoType != null && !videoType.isBlank())
                ? videoShortRepository.findByVideoTypeOrderByPublishedAtDesc(videoType, pageable)
                : videoShortRepository.findAllByOrderByPublishedAtDesc(pageable);
        return page.map(this::toDto);
    }

    @Transactional
    public VideoDto create(VideoRequest request) {
        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + request.categoryId()));
        VideoShort video = new VideoShort();
        video.setTitle(request.title());
        video.setVideoUrl(request.videoUrl());
        video.setVideoS3Key(request.videoS3Key());
        video.setThumbnailUrl(request.thumbnailUrl());
        video.setThumbnailS3Key(request.thumbnailS3Key());
        video.setDurationSeconds(request.durationSeconds());
        video.setVideoType(request.videoType() != null ? request.videoType() : "short");
        video.setCategory(category);
        return toDto(videoShortRepository.save(video));
    }

    @Transactional
    public void delete(Integer id) {
        VideoShort video = videoShortRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Video not found: " + id));
        if (video.getVideoS3Key() != null) {
            s3StorageService.deleteFile(video.getVideoS3Key());
        }
        if (video.getThumbnailS3Key() != null) {
            s3StorageService.deleteFile(video.getThumbnailS3Key());
        }
        videoShortRepository.delete(video);
    }

    private VideoDto toDto(VideoShort v) {
        return new VideoDto(
            v.getVideoId(),
            v.getTitle(),
            v.getVideoUrl(),
            v.getVideoS3Key(),
            v.getThumbnailUrl(),
            v.getThumbnailS3Key(),
            v.getDurationSeconds(),
            v.getVideoType(),
            v.getCategory().getCategoryId(),
            v.getCategory().getName(),
            v.getPublishedAt()
        );
    }
}