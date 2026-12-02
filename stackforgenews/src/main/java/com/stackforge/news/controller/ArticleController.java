package com.stackforge.news.controller;

import com.stackforge.news.dto.request.ArticleRequest;
import com.stackforge.news.dto.response.ArticleDetailDto;
import com.stackforge.news.dto.response.ArticleSummaryDto;
import com.stackforge.news.service.ArticleService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class ArticleController {

    private final ArticleService articleService;

    public ArticleController(ArticleService articleService) {
        this.articleService = articleService;
    }

    @GetMapping("/api/v1/articles")
    public ResponseEntity<Page<ArticleSummaryDto>> listArticles(
            @RequestParam(required = false) Integer editionId,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String tag,
            @RequestParam(required = false) Boolean topStory,
            @RequestParam(required = false) Boolean breaking,
            @RequestParam(required = false) String contentType,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(
                articleService.getArticles(editionId, category, tag, topStory, breaking, contentType, pageable));
    }

    @GetMapping("/api/v1/articles/{slug}")
    public ResponseEntity<ArticleDetailDto> getArticleBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(articleService.getBySlug(slug));
    }

    @GetMapping("/api/v1/admin/articles")
    public ResponseEntity<Page<ArticleSummaryDto>> listAdminArticles(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Integer editionId,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String contentType,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(
                articleService.getAdminArticles(status, search, editionId, category, contentType, pageable));
    }

    @PostMapping("/api/v1/admin/articles")
    public ResponseEntity<ArticleDetailDto> createArticle(@Valid @RequestBody ArticleRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(articleService.create(request));
    }

    @PutMapping("/api/v1/admin/articles/{id}")
    public ResponseEntity<ArticleDetailDto> updateArticle(
            @PathVariable Integer id,
            @Valid @RequestBody ArticleRequest request) {
        return ResponseEntity.ok(articleService.update(id, request));
    }

    @DeleteMapping("/api/v1/admin/articles/{id}")
    public ResponseEntity<Void> deleteArticle(@PathVariable Integer id) {
        articleService.delete(id);
        return ResponseEntity.noContent().build();
    }
}