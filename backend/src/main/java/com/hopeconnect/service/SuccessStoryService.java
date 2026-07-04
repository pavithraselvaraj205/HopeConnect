package com.hopeconnect.service;

import com.hopeconnect.dto.SuccessStoryDto;
import com.hopeconnect.entity.Profile;
import com.hopeconnect.entity.SuccessStory;
import com.hopeconnect.entity.SupportRequest;
import com.hopeconnect.exception.BadRequestException;
import com.hopeconnect.exception.ResourceNotFoundException;
import com.hopeconnect.repository.ProfileRepository;
import com.hopeconnect.repository.SuccessStoryRepository;
import com.hopeconnect.repository.SupportRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class SuccessStoryService {

    @Autowired
    private SuccessStoryRepository successStoryRepository;

    @Autowired
    private SupportRequestRepository supportRequestRepository;

    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private FileUploadService fileUploadService;

    public List<SuccessStoryDto> getAllSuccessStories() {
        return successStoryRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public SuccessStoryDto createSuccessStory(Long requestId, String title, String description, MultipartFile file) {
        SupportRequest request = supportRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Request not found: " + requestId));

        if (successStoryRepository.findBySupportRequestId(requestId).isPresent()) {
            throw new BadRequestException("Success story already exists for this support request.");
        }

        SuccessStory story = new SuccessStory();
        story.setSupportRequest(request);
        story.setTitle(title);
        story.setDescription(description);

        if (file != null && !file.isEmpty()) {
            Map<String, String> uploadResult = fileUploadService.uploadFile(file, "success_stories");
            story.setImageUrl(uploadResult.get("url"));
            story.setImagePublicId(uploadResult.get("public_id"));
        }

        SuccessStory saved = successStoryRepository.save(story);
        return mapToDto(saved);
    }

    @Transactional
    public void deleteSuccessStory(Long storyId) {
        SuccessStory story = successStoryRepository.findById(storyId)
                .orElseThrow(() -> new ResourceNotFoundException("Success story not found: " + storyId));

        if (story.getImagePublicId() != null) {
            fileUploadService.deleteFile(story.getImagePublicId());
        }

        successStoryRepository.delete(story);
    }

    public SuccessStoryDto mapToDto(SuccessStory story) {
        String beneficiaryName = story.getSupportRequest().getBeneficiary().getEmail();
        Profile beneficiaryProfile = profileRepository.findByUserId(story.getSupportRequest().getBeneficiary().getId()).orElse(null);
        if (beneficiaryProfile != null) {
            beneficiaryName = beneficiaryProfile.getName();
        }

        return SuccessStoryDto.builder()
                .id(story.getId())
                .requestId(story.getSupportRequest().getId())
                .requestTitle(story.getSupportRequest().getTitle())
                .categoryName(story.getSupportRequest().getCategory().getName())
                .title(story.getTitle())
                .description(story.getDescription())
                .imageUrl(story.getImageUrl())
                .imagePublicId(story.getImagePublicId())
                .beneficiaryName(beneficiaryName)
                .createdAt(story.getCreatedAt())
                .build();
    }
}
