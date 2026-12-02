package com.stackforge.news.service;

import com.stackforge.news.dto.request.EditionRequest;
import com.stackforge.news.dto.response.EditionDto;
import com.stackforge.news.entity.Edition;
import com.stackforge.news.exception.ResourceNotFoundException;
import com.stackforge.news.repository.EditionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EditionService {

    private final EditionRepository editionRepository;

    public EditionService(EditionRepository editionRepository) {
        this.editionRepository = editionRepository;
    }

    @Transactional(readOnly = true)
    public List<EditionDto> getAll() {
        return editionRepository.findAll().stream()
                .map(e -> new EditionDto(e.getEditionId(), e.getName(), e.getRegionCode()))
                .toList();
    }

    @Transactional
    public EditionDto create(EditionRequest request) {
        Edition edition = new Edition();
        edition.setName(request.name());
        edition.setRegionCode(request.regionCode());
        Edition saved = editionRepository.save(edition);
        return new EditionDto(saved.getEditionId(), saved.getName(), saved.getRegionCode());
    }

    @Transactional
    public void delete(Integer id) {
        if (!editionRepository.existsById(id)) {
            throw new ResourceNotFoundException("Edition not found: " + id);
        }
        editionRepository.deleteById(id);
    }
}