package com.stackforge.news.entity;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "bookmarks")
public class Bookmark {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "bookmark_id")
    private Integer bookmarkId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "article_id")
    private Article article;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "episode_id")
    private PodcastEpisode episode;

    @Column(name = "saved_at")
    private OffsetDateTime savedAt = OffsetDateTime.now();

    public Bookmark() {}

    public Integer getBookmarkId() { return bookmarkId; }
    public void setBookmarkId(Integer bookmarkId) { this.bookmarkId = bookmarkId; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Article getArticle() { return article; }
    public void setArticle(Article article) { this.article = article; }

    public PodcastEpisode getEpisode() { return episode; }
    public void setEpisode(PodcastEpisode episode) { this.episode = episode; }

    public OffsetDateTime getSavedAt() { return savedAt; }
    public void setSavedAt(OffsetDateTime savedAt) { this.savedAt = savedAt; }
}