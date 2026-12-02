package com.stackforge.news.controller;

import com.stackforge.news.dto.response.MediaUploadResponse;
import com.stackforge.news.service.S3StorageService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/media")
public class MediaController {

    private final S3StorageService s3StorageService;

    public MediaController(S3StorageService s3StorageService) {
        this.s3StorageService = s3StorageService;
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<MediaUploadResponse> upload(
            @RequestPart("file") MultipartFile file,
            @RequestParam(defaultValue = "media") String folder) {
        return ResponseEntity.ok(s3StorageService.uploadFile(file, folder));
    }

    @DeleteMapping({"", "/delete"})
    public ResponseEntity<Void> delete(@RequestParam String s3Key) {
        s3StorageService.deleteFile(s3Key);
        return ResponseEntity.noContent().build();
    }
}