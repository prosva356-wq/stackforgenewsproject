package com.stackforge.news.service;

import com.stackforge.news.dto.request.PodcastEpisodeRequest;
import com.stackforge.news.dto.request.PodcastRequest;
import com.stackforge.news.dto.response.PodcastDto;
import com.stackforge.news.dto.response.PodcastEpisodeDto;
import com.stackforge.news.entity.Podcast;
import com.stackforge.news.entity.PodcastEpisode;
import com.stackforge.news.exception.ResourceNotFoundException;
import com.stackforge.news.mapper.PodcastMapper;
import com.stackforge.news.repository.PodcastEpisodeRepository;
import com.stackforge.news.repository.PodcastRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PodcastService {

    private final PodcastRepository podcastRepository;
    private final PodcastEpisodeRepository episodeRepository;
    private final PodcastMapper podcastMapper;
    private final S3StorageService s3StorageService;

    public PodcastService(
            PodcastRepository podcastRepository,
            PodcastEpisodeRepository episodeRepository,
            PodcastMapper podcastMapper,
            S3StorageService s3StorageService) {
        this.podcastRepository = podcastRepository;
        this.episodeRepository = episodeRepository;
        this.podcastMapper = podcastMapper;
        this.s3StorageService = s3StorageService;
    }

    @Transactional(readOnly = true)
    public List<PodcastDto> getAllPodcasts() {
        return podcastRepository.findAll().stream().map(podcastMapper::toDto).toList();
    }

    @Transactional(readOnly = true)
    public PodcastDto getPodcast(Integer podcastId) {
        Podcast podcast = podcastRepository.findById(podcastId)
                .orElseThrow(() -> new ResourceNotFoundException("Podcast not found: " + podcastId));
        return podcastMapper.toDto(podcast);
    }

    @Transactional
    public PodcastDto createPodcast(PodcastRequest request) {
        Podcast podcast = new Podcast();
        podcast.setShowTitle(request.showTitle());
        podcast.setDescription(request.description());
        podcast.setCoverImageUrl(request.coverImageUrl());
        podcast.setCoverImageKey(request.coverImageKey());
        return podcastMapper.toDto(podcastRepository.save(podcast));
    }

    @Transactional
    public PodcastEpisodeDto addEpisode(Integer podcastId, PodcastEpisodeRequest request) {
        Podcast podcast = podcastRepository.findById(podcastId)
                .orElseThrow(() -> new ResourceNotFoundException("Podcast not found: " + podcastId));
        PodcastEpisode ep = new PodcastEpisode();
        ep.setPodcast(podcast);
        ep.setTitle(request.title());
        ep.setAudioUrl(request.audioUrl());
        ep.setAudioS3Key(request.audioS3Key());
        ep.setDurationMinutes(request.durationMinutes());
        return podcastMapper.toEpisodeDto(episodeRepository.save(ep));
    }

    @Transactional
    public void deletePodcast(Integer podcastId) {
        Podcast podcast = podcastRepository.findById(podcastId)
                .orElseThrow(() -> new ResourceNotFoundException("Podcast not found: " + podcastId));
        if (podcast.getCoverImageKey() != null) {
            s3StorageService.deleteFile(podcast.getCoverImageKey());
        }
        for (PodcastEpisode ep : podcast.getEpisodes()) {
            if (ep.getAudioS3Key() != null) {
                s3StorageService.deleteFile(ep.getAudioS3Key());
            }
        }
        podcastRepository.delete(podcast);
    }
}