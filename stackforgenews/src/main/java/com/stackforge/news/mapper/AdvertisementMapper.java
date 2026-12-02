package com.stackforge.news.mapper;

import com.stackforge.news.dto.response.AdvertisementDto;
import com.stackforge.news.entity.Advertisement;
import org.springframework.stereotype.Component;

@Component
public class AdvertisementMapper {

    public AdvertisementDto toDto(Advertisement ad) {
        return new AdvertisementDto(
            ad.getAdId(),
            ad.getTitle(),
            ad.getAdvertiserName(),
            ad.getImageUrl(),
            ad.getImageS3Key(),
            ad.getTargetUrl(),
            ad.getPlacement(),
            ad.getEdition() != null ? ad.getEdition().getEditionId() : null,
            ad.getCategory() != null ? ad.getCategory().getCategoryId() : null,
            ad.getStartDate(),
            ad.getEndDate(),
            ad.getIsActive(),
            ad.getImpressionsCount(),
            ad.getClicksCount()
        );
    }
}