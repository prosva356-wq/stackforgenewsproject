package com.stackforge.news.entity;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "newsletter_subscriptions")
public class NewsletterSubscription {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "subscription_id")
    private Integer subscriptionId;

    @Column(name = "email", nullable = false, length = 150)
    private String email;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "newsletter_type", nullable = false, length = 30)
    private String newsletterType;

    @Column(name = "subscribed_at")
    private OffsetDateTime subscribedAt = OffsetDateTime.now();

    public NewsletterSubscription() {}

    public Integer getSubscriptionId() { return subscriptionId; }
    public void setSubscriptionId(Integer subscriptionId) { this.subscriptionId = subscriptionId; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getNewsletterType() { return newsletterType; }
    public void setNewsletterType(String newsletterType) { this.newsletterType = newsletterType; }

    public OffsetDateTime getSubscribedAt() { return subscribedAt; }
    public void setSubscribedAt(OffsetDateTime subscribedAt) { this.subscribedAt = subscribedAt; }
}