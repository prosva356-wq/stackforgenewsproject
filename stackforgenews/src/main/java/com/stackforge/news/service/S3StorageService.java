package com.stackforge.news.service;

import com.stackforge.news.dto.response.MediaUploadResponse;
import com.stackforge.news.exception.StorageException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.io.IOException;
import java.util.UUID;

@Service
public class S3StorageService {

    private final S3Client s3Client;
    private final String bucket;
    private final String region;
    private final String endpoint;
    private final String publicUrl;

    public S3StorageService(
            S3Client s3Client,
            @Value("${app.aws.s3.bucket}") String bucket,
            @Value("${app.aws.s3.region:auto}") String region,
            @Value("${app.aws.s3.endpoint:}") String endpoint,
            @Value("${app.aws.s3.public-url:}") String publicUrl) {
        this.s3Client = s3Client;
        this.bucket = bucket;
        this.region = region;
        this.endpoint = endpoint;
        this.publicUrl = publicUrl;
    }

    public MediaUploadResponse uploadFile(MultipartFile file, String folder) {
        if (file == null || file.isEmpty()) {
            throw new StorageException("Cannot upload empty file");
        }
        String original = file.getOriginalFilename() != null ? file.getOriginalFilename() : "file";
        String sanitized = original.replaceAll("[^a-zA-Z0-9._-]", "_");
        String prefix = (folder == null || folder.isBlank()) ? "media" : folder.replaceAll("^/+|/+$", "");
        String s3Key = prefix + "/" + UUID.randomUUID() + "-" + sanitized;

        try {
            PutObjectRequest request = PutObjectRequest.builder()
                    .bucket(bucket)
                    .key(s3Key)
                    .contentType(file.getContentType())
                    .build();
            s3Client.putObject(request, RequestBody.fromInputStream(file.getInputStream(), file.getSize()));
            String url = buildPublicUrl(s3Key);
            return new MediaUploadResponse(url, s3Key);
        } catch (IOException | RuntimeException ex) {
            throw new StorageException("Failed to upload file to S3: " + ex.getMessage(), ex);
        }
    }

    public void deleteFile(String s3Key) {
        if (s3Key == null || s3Key.isBlank()) {
            return;
        }
        try {
            s3Client.deleteObject(DeleteObjectRequest.builder().bucket(bucket).key(s3Key).build());
        } catch (RuntimeException ex) {
            throw new StorageException("Failed to delete file from S3: " + ex.getMessage(), ex);
        }
    }

    private String buildPublicUrl(String s3Key) {
        if (publicUrl != null && !publicUrl.isBlank()) {
            return publicUrl.replaceAll("/+$", "") + "/" + s3Key;
        }
        if (endpoint != null && !endpoint.isBlank()) {
            return endpoint.replaceAll("/+$", "") + "/" + bucket + "/" + s3Key;
        }
        return String.format("https://%s.s3.%s.amazonaws.com/%s", bucket, region, s3Key);
    }
}