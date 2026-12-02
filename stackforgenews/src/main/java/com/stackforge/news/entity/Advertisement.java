package com.stackforge.news.entity;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "advertisements")
public class Advertisement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ad_id")
    private Integer adId;

    @Column(name = "title", nullable = false, length = 150)
    private String title;

    @Column(name = "advertiser_name", nullable = false, length = 150)
    private String advertiserName;

    @Column(name = "image_url", nullable = false, columnDefinition = "TEXT")
    private String imageUrl;

    @Column(name = "image_s3_key", length = 255)
    private String imageS3Key;

    @Column(name = "target_url", nullable = false, columnDefinition = "TEXT")
    private String targetUrl;

    @Column(name = "placement", nullable = false, length = 30)
    private String placement;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "edition_id")
    private Edition edition;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;

    @Column(name = "start_date", nullable = false)
    private OffsetDateTime startDate;

    @Column(name = "end_date", nullable = false)
    private OffsetDateTime endDate;

    @Column(name = "is_active")
    private Boolean isActive = true;

    @Column(name = "impressions_count")
    private Long impressionsCount = 0L;

    @Column(name = "clicks_count")
    private Long clicksCount = 0L;

    @Column(name = "created_at")
    private OffsetDateTime createdAt = OffsetDateTime.now();

    public Advertisement() {}

    public Integer getAdId() { return adId; }
    public void setAdId(Integer adId) { this.adId = adId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getAdvertiserName() { return advertiserName; }
    public void setAdvertiserName(String advertiserName) { this.advertiserName = advertiserName; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getImageS3Key() { return imageS3Key; }
    public void setImageS3Key(String imageS3Key) { this.imageS3Key = imageS3Key; }

    public String getTargetUrl() { return targetUrl; }
    public void setTargetUrl(String targetUrl) { this.targetUrl = targetUrl; }

    public String getPlacement() { return placement; }
    public void setPlacement(String placement) { this.placement = placement; }

    public Edition getEdition() { return edition; }
    public void setEdition(Edition edition) { this.edition = edition; }

    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }

    public OffsetDateTime getStartDate() { return startDate; }
    public void setStartDate(OffsetDateTime startDate) { this.startDate = startDate; }

    public OffsetDateTime getEndDate() { return endDate; }
    public void setEndDate(OffsetDateTime endDate) { this.endDate = endDate; }

    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }

    public Long getImpressionsCount() { return impressionsCount; }
    public void setImpressionsCount(Long impressionsCount) { this.impressionsCount = impressionsCount; }

    public Long getClicksCount() { return clicksCount; }
    public void setClicksCount(Long clicksCount) { this.clicksCount = clicksCount; }

    public OffsetDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }
}