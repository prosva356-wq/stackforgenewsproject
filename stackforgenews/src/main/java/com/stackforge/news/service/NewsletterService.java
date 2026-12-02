package com.stackforge.news.service;

import com.stackforge.news.dto.request.NewsletterRequest;
import com.stackforge.news.dto.response.NewsletterDto;
import com.stackforge.news.entity.NewsletterSubscription;
import com.stackforge.news.exception.BadRequestException;
import com.stackforge.news.repository.NewsletterRepository;
import com.stackforge.news.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class NewsletterService {

    private final NewsletterRepository newsletterRepository;
    private final UserRepository userRepository;

    public NewsletterService(NewsletterRepository newsletterRepository, UserRepository userRepository) {
        this.newsletterRepository = newsletterRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public NewsletterDto subscribe(NewsletterRequest request, String authenticatedEmail) {
        String email = request.email().trim().toLowerCase();
        if (newsletterRepository.findByEmailIgnoreCaseAndNewsletterType(email, request.newsletterType()).isPresent()) {
            throw new BadRequestException("Already subscribed to " + request.newsletterType());
        }

        NewsletterSubscription sub = new NewsletterSubscription();
        sub.setEmail(email);
        sub.setNewsletterType(request.newsletterType());
        if (authenticatedEmail != null) {
            userRepository.findByEmailIgnoreCase(authenticatedEmail).ifPresent(sub::setUser);
        }

        NewsletterSubscription saved = newsletterRepository.save(sub);
        return new NewsletterDto(saved.getSubscriptionId(), saved.getEmail(), saved.getNewsletterType(), saved.getSubscribedAt());
    }
}