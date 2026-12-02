package com.stackforge.news.repository;

import com.stackforge.news.entity.Advertisement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.OffsetDateTime;
import java.util.List;

public interface AdvertisementRepository extends JpaRepository<Advertisement, Integer> {

    @Query("""
        SELECT ad FROM Advertisement ad
        WHERE ad.isActive = true
          AND ad.startDate <= :now
          AND ad.endDate >= :now
          AND (:placement IS NULL OR ad.placement = :placement)
          AND (:editionId IS NULL OR ad.edition IS NULL OR ad.edition.editionId = :editionId)
        ORDER BY ad.createdAt DESC
    """)
    List<Advertisement> findActiveAds(
        @Param("placement") String placement,
        @Param("editionId") Integer editionId,
        @Param("now") OffsetDateTime now
    );

    @Modifying
    @Query("UPDATE Advertisement ad SET ad.impressionsCount = ad.impressionsCount + 1 WHERE ad.adId = :adId")
    void incrementImpressions(@Param("adId") Integer adId);

    @Modifying
    @Query("UPDATE Advertisement ad SET ad.clicksCount = ad.clicksCount + 1 WHERE ad.adId = :adId")
    void incrementClicks(@Param("adId") Integer adId);
}