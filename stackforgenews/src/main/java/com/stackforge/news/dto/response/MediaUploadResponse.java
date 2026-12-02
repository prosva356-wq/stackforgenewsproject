package com.stackforge.news.dto.response;

public record MediaUploadResponse(
    String url,
    String s3Key
) {}