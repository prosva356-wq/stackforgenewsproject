package com.stackforge.news.repository;

import com.stackforge.news.entity.Edition;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EditionRepository extends JpaRepository<Edition, Integer> {
    Optional<Edition> findByNameIgnoreCase(String name);
    Optional<Edition> findByRegionCodeIgnoreCase(String regionCode);
}