package com.stackforge.news.controller;

import com.stackforge.news.dto.request.UpdateUserRoleRequest;
import com.stackforge.news.dto.response.NewsletterDto;
import com.stackforge.news.dto.response.UserAdminDto;
import com.stackforge.news.entity.User;
import com.stackforge.news.exception.BadRequestException;
import com.stackforge.news.exception.ResourceNotFoundException;
import com.stackforge.news.repository.NewsletterRepository;
import com.stackforge.news.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminUserController {

    private static final Set<String> VALID_ROLES = Set.of("USER", "EDITOR", "ADMIN");
    private final UserRepository userRepository;
    private final NewsletterRepository newsletterRepository;

    public AdminUserController(UserRepository userRepository, NewsletterRepository newsletterRepository) {
        this.userRepository = userRepository;
        this.newsletterRepository = newsletterRepository;
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserAdminDto>> getAllUsers() {
        List<UserAdminDto> users = userRepository.findAll().stream()
                .map(this::toDto)
                .toList();
        return ResponseEntity.ok(users);
    }

    @PatchMapping("/users/{id}/role")
    public ResponseEntity<UserAdminDto> updateRole(
            @PathVariable Integer id,
            @Valid @RequestBody UpdateUserRoleRequest request) {
        String role = request.role().toUpperCase();
        if (!VALID_ROLES.contains(role)) {
            throw new BadRequestException("Invalid role: " + role);
        }
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + id));
        user.setRole(role);
        return ResponseEntity.ok(toDto(userRepository.save(user)));
    }

    @GetMapping("/newsletters")
    public ResponseEntity<List<NewsletterDto>> getSubscribers(@RequestParam(required = false) String newsletterType) {
        List<NewsletterDto> list = newsletterRepository.findAll().stream()
                .filter(n -> newsletterType == null || newsletterType.isBlank()
                        || n.getNewsletterType().equalsIgnoreCase(newsletterType))
                .map(n -> new NewsletterDto(
                        n.getSubscriptionId(),
                        n.getEmail(),
                        n.getNewsletterType(),
                        n.getSubscribedAt()))
                .toList();
        return ResponseEntity.ok(list);
    }

    private UserAdminDto toDto(User u) {
        return new UserAdminDto(
            u.getUserId(),
            u.getEmail(),
            u.getFullName(),
            u.getRole(),
            u.getPreferredEdition() != null ? u.getPreferredEdition().getEditionId() : null,
            u.getCreatedAt()
        );
    }
}