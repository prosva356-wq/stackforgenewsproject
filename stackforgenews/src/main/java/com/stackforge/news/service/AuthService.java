package com.stackforge.news.service;

import com.stackforge.news.dto.request.LoginRequest;
import com.stackforge.news.dto.request.RegisterRequest;
import com.stackforge.news.dto.response.AuthResponse;
import com.stackforge.news.entity.Edition;
import com.stackforge.news.entity.User;
import com.stackforge.news.exception.BadRequestException;
import com.stackforge.news.exception.ResourceNotFoundException;
import com.stackforge.news.repository.EditionRepository;
import com.stackforge.news.repository.UserRepository;
import com.stackforge.news.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final EditionRepository editionRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthService(
            UserRepository userRepository,
            EditionRepository editionRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.editionRepository = editionRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmailIgnoreCase(request.email())) {
            throw new BadRequestException("Email is already registered");
        }

        User user = new User();
        user.setEmail(request.email().trim().toLowerCase());
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setFullName(request.fullName().trim());
        user.setRole("USER");

        if (request.preferredEditionId() != null) {
            Edition edition = editionRepository.findById(request.preferredEditionId())
                    .orElseThrow(() -> new ResourceNotFoundException("Edition not found"));
            user.setPreferredEdition(edition);
        } else {
            editionRepository.findById(1).ifPresent(user::setPreferredEdition);
        }

        User saved = userRepository.save(user);
        String token = jwtService.generateToken(saved.getEmail(), saved.getRole());
        Integer editionId = saved.getPreferredEdition() != null ? saved.getPreferredEdition().getEditionId() : null;
        return new AuthResponse(token, saved.getEmail(), saved.getFullName(), saved.getRole(), editionId);
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password()));

        User user = userRepository.findByEmailIgnoreCase(request.email())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String token = jwtService.generateToken(user.getEmail(), user.getRole());
        Integer editionId = user.getPreferredEdition() != null ? user.getPreferredEdition().getEditionId() : null;
        return new AuthResponse(token, user.getEmail(), user.getFullName(), user.getRole(), editionId);
    }
}