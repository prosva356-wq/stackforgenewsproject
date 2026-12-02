package com.stackforge.news.service;

import com.stackforge.news.dto.request.TagRequest;
import com.stackforge.news.dto.response.TagDto;
import com.stackforge.news.entity.Tag;
import com.stackforge.news.exception.ResourceNotFoundException;
import com.stackforge.news.repository.TagRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class TagService {

    private final TagRepository tagRepository;

    public TagService(TagRepository tagRepository) {
        this.tagRepository = tagRepository;
    }

    @Transactional(readOnly = true)
    public List<TagDto> getAll(boolean trendingOnly) {
        List<Tag> tags = trendingOnly ? tagRepository.findByIsTrendingTrue() : tagRepository.findAll();
        return tags.stream().map(t -> new TagDto(t.getTagId(), t.getName(), t.getIsTrending())).toList();
    }

    @Transactional
    public TagDto create(TagRequest request) {
        Tag tag = new Tag();
        tag.setName(request.name().trim());
        tag.setIsTrending(Boolean.TRUE.equals(request.isTrending()));
        Tag saved = tagRepository.save(tag);
        return new TagDto(saved.getTagId(), saved.getName(), saved.getIsTrending());
    }

    @Transactional
    public TagDto toggleTrending(Integer id) {
        Tag tag = tagRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Tag not found: " + id));
        tag.setIsTrending(!Boolean.TRUE.equals(tag.getIsTrending()));
        Tag saved = tagRepository.save(tag);
        return new TagDto(saved.getTagId(), saved.getName(), saved.getIsTrending());
    }

    @Transactional
    public void delete(Integer id) {
        if (!tagRepository.existsById(id)) {
            throw new ResourceNotFoundException("Tag not found: " + id);
        }
        tagRepository.deleteById(id);
    }
}