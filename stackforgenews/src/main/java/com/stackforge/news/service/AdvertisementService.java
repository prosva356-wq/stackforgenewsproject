package com.stackforge.news.service;

import com.stackforge.news.dto.request.AdvertisementRequest;
import com.stackforge.news.dto.response.AdvertisementDto;
import com.stackforge.news.entity.Advertisement;
import com.stackforge.news.exception.ResourceNotFoundException;
import com.stackforge.news.mapper.AdvertisementMapper;
import com.stackforge.news.repository.AdvertisementRepository;
import com.stackforge.news.repository.CategoryRepository;
import com.stackforge.news.repository.EditionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.List;

@Service
public class AdvertisementService {

    private final AdvertisementRepository advertisementRepository;
    private final EditionRepository editionRepository;
    private final CategoryRepository categoryRepository;
    private final AdvertisementMapper advertisementMapper;
    private final S3StorageService s3StorageService;

    public AdvertisementService(
            AdvertisementRepository advertisementRepository,
            EditionRepository editionRepository,
            CategoryRepository categoryRepository,
            AdvertisementMapper advertisementMapper,
            S3StorageService s3StorageService) {
        this.advertisementRepository = advertisementRepository;
        this.editionRepository = editionRepository;
        this.categoryRepository = categoryRepository;
        this.advertisementMapper = advertisementMapper;
        this.s3StorageService = s3StorageService;
    }

    @Transactional
    public List<AdvertisementDto> getActiveAds(String placement, Integer editionId) {
        List<Advertisement> ads = advertisementRepository.findActiveAds(placement, editionId, OffsetDateTime.now());
        for (Advertisement ad : ads) {
            advertisementRepository.incrementImpressions(ad.getAdId());
        }
        return ads.stream().map(advertisementMapper::toDto).toList();
    }

    @Transactional
    public void recordClick(Integer adId) {
        if (!advertisementRepository.existsById(adId)) {
            throw new ResourceNotFoundException("Advertisement not found: " + adId);
        }
        advertisementRepository.incrementClicks(adId);
    }

    @Transactional(readOnly = true)
    public List<AdvertisementDto> getAllAds() {
        return advertisementRepository.findAll().stream().map(advertisementMapper::toDto).toList();
    }

    @Transactional
    public AdvertisementDto create(AdvertisementRequest request) {
        Advertisement ad = new Advertisement();
        applyRequest(ad, request);
        return advertisementMapper.toDto(advertisementRepository.save(ad));
    }

    @Transactional
    public AdvertisementDto update(Integer adId, AdvertisementRequest request) {
        Advertisement ad = advertisementRepository.findById(adId)
                .orElseThrow(() -> new ResourceNotFoundException("Advertisement not found: " + adId));
        if (ad.getImageS3Key() != null && request.imageS3Key() != null
                && !ad.getImageS3Key().equals(request.imageS3Key())) {
            s3StorageService.deleteFile(ad.getImageS3Key());
        }
        applyRequest(ad, request);
        return advertisementMapper.toDto(advertisementRepository.save(ad));
    }

    @Transactional
    public void delete(Integer adId) {
        Advertisement ad = advertisementRepository.findById(adId)
                .orElseThrow(() -> new ResourceNotFoundException("Advertisement not found: " + adId));
        if (ad.getImageS3Key() != null && !ad.getImageS3Key().isBlank()) {
            s3StorageService.deleteFile(ad.getImageS3Key());
        }
        advertisementRepository.delete(ad);
    }

    private void applyRequest(Advertisement ad, AdvertisementRequest request) {
        ad.setTitle(request.title());
        ad.setAdvertiserName(request.advertiserName());
        ad.setImageUrl(request.imageUrl());
        ad.setImageS3Key(request.imageS3Key());
        ad.setTargetUrl(request.targetUrl());
        ad.setPlacement(request.placement());
        ad.setStartDate(request.startDate());
        ad.setEndDate(request.endDate());
        ad.setIsActive(request.isActive() != null ? request.isActive() : Boolean.TRUE);
        ad.setEdition(request.editionId() != null
                ? editionRepository.findById(request.editionId())
                        .orElseThrow(() -> new ResourceNotFoundException("Edition not found"))
                : null);
        ad.setCategory(request.categoryId() != null
                ? categoryRepository.findById(request.categoryId())
                        .orElseThrow(() -> new ResourceNotFoundException("Category not found"))
                : null);
    }
}