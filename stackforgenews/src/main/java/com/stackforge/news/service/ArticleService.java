package com.stackforge.news.service;

import com.stackforge.news.dto.request.ArticleRequest;
import com.stackforge.news.dto.response.ArticleDetailDto;
import com.stackforge.news.dto.response.ArticleSummaryDto;
import com.stackforge.news.entity.*;
import com.stackforge.news.exception.BadRequestException;
import com.stackforge.news.exception.ResourceNotFoundException;
import com.stackforge.news.mapper.ArticleMapper;
import com.stackforge.news.repository.*;
import jakarta.persistence.criteria.JoinType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Set;

@Service
public class ArticleService {

    private final ArticleRepository articleRepository;
    private final CategoryRepository categoryRepository;
    private final AuthorRepository authorRepository;
    private final EditionRepository editionRepository;
    private final TagRepository tagRepository;
    private final ArticleMapper articleMapper;
    private final S3StorageService s3StorageService;

    public ArticleService(
            ArticleRepository articleRepository,
            CategoryRepository categoryRepository,
            AuthorRepository authorRepository,
            EditionRepository editionRepository,
            TagRepository tagRepository,
            ArticleMapper articleMapper,
            S3StorageService s3StorageService) {
        this.articleRepository = articleRepository;
        this.categoryRepository = categoryRepository;
        this.authorRepository = authorRepository;
        this.editionRepository = editionRepository;
        this.tagRepository = tagRepository;
        this.articleMapper = articleMapper;
        this.s3StorageService = s3StorageService;
    }

    @Transactional(readOnly = true)
    public Page<ArticleSummaryDto> getArticles(
            Integer editionId,
            String categorySlug,
            String tagName,
            Boolean topStory,
            Boolean breaking,
            String contentType,
            Pageable pageable) {
        return getArticlesByFilter("published", null, editionId, categorySlug, tagName, topStory, breaking, contentType, pageable);
    }

    @Transactional(readOnly = true)
    public Page<ArticleSummaryDto> getAdminArticles(
            String status,
            String search,
            Integer editionId,
            String categorySlug,
            String contentType,
            Pageable pageable) {
        return getArticlesByFilter(status, search, editionId, categorySlug, null, null, null, contentType, pageable);
    }

    private Page<ArticleSummaryDto> getArticlesByFilter(
            String status,
            String search,
            Integer editionId,
            String categorySlug,
            String tagName,
            Boolean topStory,
            Boolean breaking,
            String contentType,
            Pageable pageable) {
        Specification<Article> spec = (root, query, cb) -> {
            query.distinct(true);
            var predicates = new java.util.ArrayList<jakarta.persistence.criteria.Predicate>();
            if (status != null && !status.isBlank()) {
                predicates.add(cb.equal(root.get("status"), status));
            }
            if (search != null && !search.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("title")), "%" + search.trim().toLowerCase() + "%"));
            }

            if (editionId != null) {
                var editionsJoin = root.join("editions", JoinType.INNER);
                predicates.add(cb.equal(editionsJoin.get("editionId"), editionId));
            }
            if (categorySlug != null && !categorySlug.isBlank()) {
                predicates.add(cb.equal(root.get("category").get("slug"), categorySlug));
            }
            if (tagName != null && !tagName.isBlank()) {
                var tagsJoin = root.join("tags", JoinType.INNER);
                predicates.add(cb.equal(cb.lower(tagsJoin.get("name")), tagName.toLowerCase()));
            }
            if (topStory != null) {
                predicates.add(cb.equal(root.get("isTopStory"), topStory));
            }
            if (breaking != null) {
                predicates.add(cb.equal(root.get("isBreaking"), breaking));
            }
            if (contentType != null && !contentType.isBlank()) {
                predicates.add(cb.equal(root.get("contentType"), contentType));
            }
            return cb.and(predicates.toArray(new jakarta.persistence.criteria.Predicate[0]));
        };

        Pageable sorted = pageable.getSort().isSorted()
                ? pageable
                : PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(), Sort.by(Sort.Direction.DESC, "publishedAt"));

        return articleRepository.findAll(spec, sorted).map(articleMapper::toSummaryDto);
    }

    @Transactional(readOnly = true)
    public ArticleDetailDto getBySlug(String slug) {
        Article article = articleRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Article not found: " + slug));
        return articleMapper.toDetailDto(article);
    }

    @Transactional
    public ArticleDetailDto create(ArticleRequest request) {
        if (articleRepository.findBySlug(request.slug()).isPresent()) {
            throw new BadRequestException("Article slug already exists: " + request.slug());
        }
        Article article = new Article();
        applyRequest(article, request);
        return articleMapper.toDetailDto(articleRepository.save(article));
    }

    @Transactional
    public ArticleDetailDto update(Integer id, ArticleRequest request) {
        Article article = articleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Article not found: " + id));

        String oldKey = article.getFeaturedImageKey();
        String newKey = request.featuredImageKey();
        if (oldKey != null && !oldKey.isBlank() && newKey != null && !oldKey.equals(newKey)) {
            s3StorageService.deleteFile(oldKey);
        }

        applyRequest(article, request);
        return articleMapper.toDetailDto(articleRepository.save(article));
    }

    @Transactional
    public void delete(Integer id) {
        Article article = articleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Article not found: " + id));
        if (article.getFeaturedImageKey() != null && !article.getFeaturedImageKey().isBlank()) {
            s3StorageService.deleteFile(article.getFeaturedImageKey());
        }
        articleRepository.delete(article);
    }

    private void applyRequest(Article article, ArticleRequest request) {
        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + request.categoryId()));
        Author author = authorRepository.findById(request.authorId())
                .orElseThrow(() -> new ResourceNotFoundException("Author not found: " + request.authorId()));

        article.setTitle(request.title());
        article.setSlug(request.slug());
        article.setSummary(request.summary());
        article.setContent(request.content());
        article.setContentType(request.contentType() != null ? request.contentType() : "news");
        article.setFeaturedImageUrl(request.featuredImageUrl());
        article.setFeaturedImageKey(request.featuredImageKey());
        article.setIsTopStory(Boolean.TRUE.equals(request.isTopStory()));
        article.setIsBreaking(Boolean.TRUE.equals(request.isBreaking()));
        article.setCategory(category);
        article.setAuthor(author);
        if (request.status() != null) {
            article.setStatus(request.status());
        }

        if (request.editionIds() != null) {
            article.setEditions(new HashSet<>(editionRepository.findAllById(request.editionIds())));
        }
        if (request.tagNames() != null) {
            Set<Tag> tags = new HashSet<>();
            for (String tagName : request.tagNames()) {
                Tag tag = tagRepository.findByNameIgnoreCase(tagName.trim())
                        .orElseGet(() -> {
                            Tag t = new Tag();
                            t.setName(tagName.trim());
                            return tagRepository.save(t);
                        });
                tags.add(tag);
            }
            article.setTags(tags);
        }
    }
}