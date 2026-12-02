package com.stackforge.news.controller;

import com.stackforge.news.dto.request.TagRequest;
import com.stackforge.news.dto.response.TagDto;
import com.stackforge.news.service.TagService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class TagController {

    private final TagService tagService;

    public TagController(TagService tagService) {
        this.tagService = tagService;
    }

    @GetMapping("/api/v1/tags")
    public ResponseEntity<List<TagDto>> getAll(@RequestParam(defaultValue = "false") boolean trendingOnly) {
        return ResponseEntity.ok(tagService.getAll(trendingOnly));
    }

    @PostMapping("/api/v1/admin/tags")
    public ResponseEntity<TagDto> create(@Valid @RequestBody TagRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(tagService.create(request));
    }

    @PatchMapping("/api/v1/admin/tags/{id}/trending")
    public ResponseEntity<TagDto> toggleTrending(@PathVariable Integer id) {
        return ResponseEntity.ok(tagService.toggleTrending(id));
    }

    @DeleteMapping("/api/v1/admin/tags/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        tagService.delete(id);
        return ResponseEntity.noContent().build();
    }
}