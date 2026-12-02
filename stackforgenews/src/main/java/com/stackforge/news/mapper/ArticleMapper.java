package com.stackforge.news.mapper;

import com.stackforge.news.dto.response.ArticleDetailDto;
import com.stackforge.news.dto.response.ArticleSummaryDto;
import com.stackforge.news.entity.Article;
import com.stackforge.news.entity.Edition;
import com.stackforge.news.entity.Tag;
import org.springframework.stereotype.Component;

import java.util.stream.Collectors;

@Component
public class ArticleMapper {

    public ArticleSummaryDto toSummaryDto(Article article) {
        return new ArticleSummaryDto(
            article.getArticleId(),
            article.getTitle(),
            article.getSlug(),
            article.getSummary(),
            article.getContentType(),
            article.getFeaturedImageUrl(),
            article.getIsTopStory(),
            article.getIsBreaking(),
            article.getCategory().getName(),
            article.getCategory().getSlug(),
            article.getAuthor().getFullName(),
            article.getPublishedAt(),
            article.getStatus(),
            article.getEditions().stream().map(Edition::getName).collect(Collectors.toSet()),
            article.getTags().stream().map(Tag::getName).collect(Collectors.toSet())
        );
    }

    public ArticleDetailDto toDetailDto(Article article) {
        return new ArticleDetailDto(
            article.getArticleId(),
            article.getTitle(),
            article.getSlug(),
            article.getSummary(),
            article.getContent(),
            article.getContentType(),
            article.getFeaturedImageUrl(),
            article.getFeaturedImageKey(),
            article.getIsTopStory(),
            article.getIsBreaking(),
            article.getCategory().getCategoryId(),
            article.getCategory().getName(),
            article.getCategory().getSlug(),
            article.getAuthor().getAuthorId(),
            article.getAuthor().getFullName(),
            article.getAuthor().getRoleTitle(),
            article.getPublishedAt(),
            article.getStatus(),
            article.getEditions().stream().map(Edition::getName).collect(Collectors.toSet()),
            article.getTags().stream().map(Tag::getName).collect(Collectors.toSet())
        );
    }
}