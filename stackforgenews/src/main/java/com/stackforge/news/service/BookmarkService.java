package com.stackforge.news.service;

import com.stackforge.news.dto.request.BookmarkRequest;
import com.stackforge.news.dto.response.BookmarkDto;
import com.stackforge.news.entity.Article;
import com.stackforge.news.entity.Bookmark;
import com.stackforge.news.entity.PodcastEpisode;
import com.stackforge.news.entity.User;
import com.stackforge.news.exception.BadRequestException;
import com.stackforge.news.exception.ResourceNotFoundException;
import com.stackforge.news.repository.ArticleRepository;
import com.stackforge.news.repository.BookmarkRepository;
import com.stackforge.news.repository.PodcastEpisodeRepository;
import com.stackforge.news.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class BookmarkService {

    private final BookmarkRepository bookmarkRepository;
    private final UserRepository userRepository;
    private final ArticleRepository articleRepository;
    private final PodcastEpisodeRepository episodeRepository;

    public BookmarkService(
            BookmarkRepository bookmarkRepository,
            UserRepository userRepository,
            ArticleRepository articleRepository,
            PodcastEpisodeRepository episodeRepository) {
        this.bookmarkRepository = bookmarkRepository;
        this.userRepository = userRepository;
        this.articleRepository = articleRepository;
        this.episodeRepository = episodeRepository;
    }

    @Transactional(readOnly = true)
    public List<BookmarkDto> getMyBookmarks(String email) {
        User user = getUser(email);
        return bookmarkRepository.findByUserUserIdOrderBySavedAtDesc(user.getUserId()).stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public BookmarkDto addBookmark(String email, BookmarkRequest request) {
        if (request.articleId() == null && request.episodeId() == null) {
            throw new BadRequestException("Either articleId or episodeId must be provided");
        }
        User user = getUser(email);
        Bookmark bookmark = new Bookmark();
        bookmark.setUser(user);

        if (request.articleId() != null) {
            Article article = articleRepository.findById(request.articleId())
                    .orElseThrow(() -> new ResourceNotFoundException("Article not found"));
            bookmark.setArticle(article);
        }
        if (request.episodeId() != null) {
            PodcastEpisode episode = episodeRepository.findById(request.episodeId())
                    .orElseThrow(() -> new ResourceNotFoundException("Podcast episode not found"));
            bookmark.setEpisode(episode);
        }

        return toDto(bookmarkRepository.save(bookmark));
    }

    @Transactional
    public void removeBookmark(String email, Integer bookmarkId) {
        User user = getUser(email);
        Bookmark bookmark = bookmarkRepository.findById(bookmarkId)
                .orElseThrow(() -> new ResourceNotFoundException("Bookmark not found"));
        if (!bookmark.getUser().getUserId().equals(user.getUserId())) {
            throw new BadRequestException("Cannot delete another user's bookmark");
        }
        bookmarkRepository.delete(bookmark);
    }

    private User getUser(String email) {
        return userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private BookmarkDto toDto(Bookmark b) {
        return new BookmarkDto(
            b.getBookmarkId(),
            b.getArticle() != null ? b.getArticle().getArticleId() : null,
            b.getArticle() != null ? b.getArticle().getTitle() : null,
            b.getArticle() != null ? b.getArticle().getSlug() : null,
            b.getEpisode() != null ? b.getEpisode().getEpisodeId() : null,
            b.getEpisode() != null ? b.getEpisode().getTitle() : null,
            b.getSavedAt()
        );
    }
}