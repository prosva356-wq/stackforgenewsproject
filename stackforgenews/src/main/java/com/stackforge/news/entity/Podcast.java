package com.stackforge.news.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "podcasts")
public class Podcast {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "podcast_id")
    private Integer podcastId;

    @Column(name = "show_title", nullable = false, unique = true, length = 150)
    private String showTitle;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "cover_image_url", columnDefinition = "TEXT")
    private String coverImageUrl;

    @Column(name = "cover_image_key", length = 255)
    private String coverImageKey;

    @OneToMany(mappedBy = "podcast", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<PodcastEpisode> episodes = new ArrayList<>();

    public Podcast() {}

    public Integer getPodcastId() { return podcastId; }
    public void setPodcastId(Integer podcastId) { this.podcastId = podcastId; }

    public String getShowTitle() { return showTitle; }
    public void setShowTitle(String showTitle) { this.showTitle = showTitle; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getCoverImageUrl() { return coverImageUrl; }
    public void setCoverImageUrl(String coverImageUrl) { this.coverImageUrl = coverImageUrl; }

    public String getCoverImageKey() { return coverImageKey; }
    public void setCoverImageKey(String coverImageKey) { this.coverImageKey = coverImageKey; }

    public List<PodcastEpisode> getEpisodes() { return episodes; }
    public void setEpisodes(List<PodcastEpisode> episodes) { this.episodes = episodes; }
}