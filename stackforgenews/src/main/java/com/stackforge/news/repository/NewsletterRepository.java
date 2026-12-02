package com.stackforge.news.repository;

import com.stackforge.news.entity.NewsletterSubscription;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface NewsletterRepository extends JpaRepository<NewsletterSubscription, Integer> {
    Optional<NewsletterSubscription> findByEmailIgnoreCaseAndNewsletterType(String email, String newsletterType);
    List<NewsletterSubscription> findByUserUserId(Integer userId);
}