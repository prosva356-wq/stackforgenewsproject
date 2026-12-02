package com.stackforge.news.controller;

import com.stackforge.news.dto.request.PodcastEpisodeRequest;
import com.stackforge.news.dto.request.PodcastRequest;
import com.stackforge.news.dto.response.PodcastDto;
import com.stackforge.news.dto.response.PodcastEpisodeDto;
import com.stackforge.news.service.PodcastService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class PodcastController {

    private final PodcastService podcastService;

    public PodcastController(PodcastService podcastService) {
        this.podcastService = podcastService;
    }

    @GetMapping("/api/v1/podcasts")
    public ResponseEntity<List<PodcastDto>> getAll() {
        return ResponseEntity.ok(podcastService.getAllPodcasts());
    }

    @GetMapping("/api/v1/podcasts/{id}")
    public ResponseEntity<PodcastDto> getById(@PathVariable Integer id) {
        return ResponseEntity.ok(podcastService.getPodcast(id));
    }

    @PostMapping("/api/v1/admin/podcasts")
    public ResponseEntity<PodcastDto> createPodcast(@Valid @RequestBody PodcastRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(podcastService.createPodcast(request));
    }

    @PostMapping("/api/v1/admin/podcasts/{id}/episodes")
    public ResponseEntity<PodcastEpisodeDto> addEpisode(
            @PathVariable Integer id,
            @Valid @RequestBody PodcastEpisodeRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(podcastService.addEpisode(id, request));
    }

    @DeleteMapping("/api/v1/admin/podcasts/{id}")
    public ResponseEntity<Void> deletePodcast(@PathVariable Integer id) {
        podcastService.deletePodcast(id);
        return ResponseEntity.noContent().build();
    }
}