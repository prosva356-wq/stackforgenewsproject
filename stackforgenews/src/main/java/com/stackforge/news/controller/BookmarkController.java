package com.stackforge.news.controller;

import com.stackforge.news.dto.request.BookmarkRequest;
import com.stackforge.news.dto.response.BookmarkDto;
import com.stackforge.news.service.BookmarkService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/bookmarks")
public class BookmarkController {

    private final BookmarkService bookmarkService;

    public BookmarkController(BookmarkService bookmarkService) {
        this.bookmarkService = bookmarkService;
    }

    @GetMapping
    public ResponseEntity<List<BookmarkDto>> getMyBookmarks(Authentication authentication) {
        return ResponseEntity.ok(bookmarkService.getMyBookmarks(authentication.getName()));
    }

    @PostMapping
    public ResponseEntity<BookmarkDto> addBookmark(
            Authentication authentication,
            @RequestBody BookmarkRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(bookmarkService.addBookmark(authentication.getName(), request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> removeBookmark(
            Authentication authentication,
            @PathVariable Integer id) {
        bookmarkService.removeBookmark(authentication.getName(), id);
        return ResponseEntity.noContent().build();
    }
}