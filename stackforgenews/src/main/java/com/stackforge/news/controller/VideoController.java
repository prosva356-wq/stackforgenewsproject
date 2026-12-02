package com.stackforge.news.controller;

import com.stackforge.news.dto.request.VideoRequest;
import com.stackforge.news.dto.response.VideoDto;
import com.stackforge.news.service.VideoService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class VideoController {

    private final VideoService videoService;

    public VideoController(VideoService videoService) {
        this.videoService = videoService;
    }

    @GetMapping("/api/v1/videos")
    public ResponseEntity<Page<VideoDto>> listVideos(
            @RequestParam(required = false) String videoType,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(videoService.getVideos(videoType, pageable));
    }

    @PostMapping("/api/v1/admin/videos")
    public ResponseEntity<VideoDto> create(@Valid @RequestBody VideoRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(videoService.create(request));
    }

    @DeleteMapping("/api/v1/admin/videos/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        videoService.delete(id);
        return ResponseEntity.noContent().build();
    }
}