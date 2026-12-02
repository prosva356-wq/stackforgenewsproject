package com.stackforge.news.controller;

import com.stackforge.news.dto.request.EditionRequest;
import com.stackforge.news.dto.response.EditionDto;
import com.stackforge.news.service.EditionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class EditionController {

    private final EditionService editionService;

    public EditionController(EditionService editionService) {
        this.editionService = editionService;
    }

    @GetMapping("/api/v1/editions")
    public ResponseEntity<List<EditionDto>> getAll() {
        return ResponseEntity.ok(editionService.getAll());
    }

    @PostMapping("/api/v1/admin/editions")
    public ResponseEntity<EditionDto> create(@Valid @RequestBody EditionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(editionService.create(request));
    }

    @DeleteMapping("/api/v1/admin/editions/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        editionService.delete(id);
        return ResponseEntity.noContent().build();
    }
}