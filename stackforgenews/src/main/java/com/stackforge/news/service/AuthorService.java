package com.stackforge.news.service;

import com.stackforge.news.dto.request.AuthorRequest;
import com.stackforge.news.dto.response.AuthorDto;
import com.stackforge.news.entity.Author;
import com.stackforge.news.exception.ResourceNotFoundException;
import com.stackforge.news.repository.AuthorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AuthorService {

    private final AuthorRepository authorRepository;
    private final S3StorageService s3StorageService;

    public AuthorService(AuthorRepository authorRepository, S3StorageService s3StorageService) {
        this.authorRepository = authorRepository;
        this.s3StorageService = s3StorageService;
    }

    @Transactional(readOnly = true)
    public List<AuthorDto> getAll() {
        return authorRepository.findAll().stream().map(this::toDto).toList();
    }

    @Transactional
    public AuthorDto create(AuthorRequest request) {
        Author author = new Author();
        author.setFullName(request.fullName());
        author.setRoleTitle(request.roleTitle());
        author.setBio(request.bio());
        author.setProfileImageUrl(request.profileImageUrl());
        author.setProfileImageKey(request.profileImageKey());
        return toDto(authorRepository.save(author));
    }

    @Transactional
    public AuthorDto update(Integer id, AuthorRequest request) {
        Author author = authorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Author not found: " + id));
        if (author.getProfileImageKey() != null && request.profileImageKey() != null
                && !author.getProfileImageKey().equals(request.profileImageKey())) {
            s3StorageService.deleteFile(author.getProfileImageKey());
        }
        author.setFullName(request.fullName());
        author.setRoleTitle(request.roleTitle());
        author.setBio(request.bio());
        author.setProfileImageUrl(request.profileImageUrl());
        author.setProfileImageKey(request.profileImageKey());
        return toDto(authorRepository.save(author));
    }

    @Transactional
    public void delete(Integer id) {
        Author author = authorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Author not found: " + id));
        if (author.getProfileImageKey() != null && !author.getProfileImageKey().isBlank()) {
            s3StorageService.deleteFile(author.getProfileImageKey());
        }
        authorRepository.delete(author);
    }

    private AuthorDto toDto(Author a) {
        return new AuthorDto(
            a.getAuthorId(),
            a.getFullName(),
            a.getRoleTitle(),
            a.getBio(),
            a.getProfileImageUrl(),
            a.getProfileImageKey()
        );
    }
}