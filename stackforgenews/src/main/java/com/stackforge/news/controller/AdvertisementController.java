package com.stackforge.news.controller;

import com.stackforge.news.dto.request.AdvertisementRequest;
import com.stackforge.news.dto.response.AdvertisementDto;
import com.stackforge.news.service.AdvertisementService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class AdvertisementController {

    private final AdvertisementService advertisementService;

    public AdvertisementController(AdvertisementService advertisementService) {
        this.advertisementService = advertisementService;
    }

    @GetMapping("/api/v1/ads")
    public ResponseEntity<List<AdvertisementDto>> getActiveAds(
            @RequestParam(required = false) String placement,
            @RequestParam(required = false) Integer editionId) {
        return ResponseEntity.ok(advertisementService.getActiveAds(placement, editionId));
    }

    @PostMapping("/api/v1/ads/{id}/click")
    public ResponseEntity<Void> trackClick(@PathVariable Integer id) {
        advertisementService.recordClick(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/api/v1/admin/ads")
    public ResponseEntity<List<AdvertisementDto>> getAllAds() {
        return ResponseEntity.ok(advertisementService.getAllAds());
    }

    @PostMapping("/api/v1/admin/ads")
    public ResponseEntity<AdvertisementDto> createAd(@Valid @RequestBody AdvertisementRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(advertisementService.create(request));
    }

    @PutMapping("/api/v1/admin/ads/{id}")
    public ResponseEntity<AdvertisementDto> updateAd(
            @PathVariable Integer id,
            @Valid @RequestBody AdvertisementRequest request) {
        return ResponseEntity.ok(advertisementService.update(id, request));
    }

    @DeleteMapping("/api/v1/admin/ads/{id}")
    public ResponseEntity<Void> deleteAd(@PathVariable Integer id) {
        advertisementService.delete(id);
        return ResponseEntity.noContent().build();
    }
}