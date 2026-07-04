package com.hopeconnect.service;

import com.hopeconnect.dto.SupportRequestCreateDto;
import com.hopeconnect.dto.SupportRequestDetailDto;
import com.hopeconnect.entity.*;
import com.hopeconnect.exception.BadRequestException;
import com.hopeconnect.exception.ResourceNotFoundException;
import com.hopeconnect.repository.CategoryRepository;
import com.hopeconnect.repository.ProfileRepository;
import com.hopeconnect.repository.SupportRequestRepository;
import com.hopeconnect.repository.SupportingDocumentRepository;
import com.hopeconnect.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class SupportRequestService {

    @Autowired
    private SupportRequestRepository supportRequestRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private SupportingDocumentRepository supportingDocumentRepository;

    @Autowired
    private FileUploadService fileUploadService;

    @Autowired
    private NotificationService notificationService;

    @Transactional
    public SupportRequestDetailDto createRequest(Long beneficiaryId, SupportRequestCreateDto createDto) {
        User beneficiary = userRepository.findById(beneficiaryId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + beneficiaryId));

        Category category = categoryRepository.findById(createDto.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + createDto.getCategoryId()));

        UrgencyLevel urgency;
        try {
            urgency = UrgencyLevel.valueOf(createDto.getUrgencyLevel().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid urgency level: " + createDto.getUrgencyLevel());
        }

        SupportRequest request = new SupportRequest();
        request.setBeneficiary(beneficiary);
        request.setCategory(category);
        request.setTitle(createDto.getTitle());
        request.setDescription(createDto.getDescription());
        request.setRequiredAmount(createDto.getRequiredAmount());
        request.setRequiredItem(createDto.getRequiredItem());
        request.setUrgencyLevel(urgency);
        request.setLocation(createDto.getLocation());
        request.setStatus(RequestStatus.PENDING);
        request.setVerificationStatus(VerificationStatus.PENDING);

        SupportRequest saved = supportRequestRepository.save(request);
        return mapToDetailDto(saved);
    }

    @Transactional
    public SupportRequestDetailDto updateRequest(Long requestId, Long beneficiaryId, SupportRequestCreateDto updateDto) {
        SupportRequest request = supportRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Support request not found: " + requestId));

        if (!request.getBeneficiary().getId().equals(beneficiaryId)) {
            throw new BadRequestException("You are not authorized to update this request.");
        }

        Category category = categoryRepository.findById(updateDto.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + updateDto.getCategoryId()));

        UrgencyLevel urgency;
        try {
            urgency = UrgencyLevel.valueOf(updateDto.getUrgencyLevel().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid urgency level: " + updateDto.getUrgencyLevel());
        }

        request.setCategory(category);
        request.setTitle(updateDto.getTitle());
        request.setDescription(updateDto.getDescription());
        request.setRequiredAmount(updateDto.getRequiredAmount());
        request.setRequiredItem(updateDto.getRequiredItem());
        request.setUrgencyLevel(urgency);
        request.setLocation(updateDto.getLocation());

        SupportRequest saved = supportRequestRepository.save(request);
        return mapToDetailDto(saved);
    }

    @Transactional
    public void deleteRequest(Long requestId, Long beneficiaryId) {
        SupportRequest request = supportRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Support request not found: " + requestId));

        if (!request.getBeneficiary().getId().equals(beneficiaryId)) {
            throw new BadRequestException("You are not authorized to delete this request.");
        }

        // Delete associated files
        for (SupportingDocument doc : request.getSupportingDocuments()) {
            fileUploadService.deleteFile(doc.getPublicId());
        }

        supportRequestRepository.delete(request);
    }

    @Transactional
    public SupportRequestDetailDto addDocument(Long requestId, Long beneficiaryId, String docTypeStr, MultipartFile file) {
        SupportRequest request = supportRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Support request not found: " + requestId));

        if (!request.getBeneficiary().getId().equals(beneficiaryId)) {
            throw new BadRequestException("You are not authorized to update this request.");
        }

        DocumentType docType;
        try {
            docType = DocumentType.valueOf(docTypeStr.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid document type: " + docTypeStr);
        }

        Map<String, String> uploadResult = fileUploadService.uploadFile(file, "documents");

        SupportingDocument doc = new SupportingDocument();
        doc.setSupportRequest(request);
        doc.setDocType(docType);
        doc.setFileUrl(uploadResult.get("url"));
        doc.setPublicId(uploadResult.get("public_id"));
        doc.setFileName(uploadResult.get("file_name"));
        supportingDocumentRepository.save(doc);

        request.getSupportingDocuments().add(doc);
        return mapToDetailDto(request);
    }

    @Transactional
    public SupportRequestDetailDto updateVerificationStatus(Long requestId, String verificationStatusStr, String requestStatusStr) {
        SupportRequest request = supportRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Support request not found: " + requestId));

        if (verificationStatusStr != null) {
            try {
                VerificationStatus vStatus = VerificationStatus.valueOf(verificationStatusStr.toUpperCase());
                request.setVerificationStatus(vStatus);
                // Auto approve if verified
                if (vStatus == VerificationStatus.VERIFIED) {
                    request.setStatus(RequestStatus.APPROVED);
                } else if (vStatus == VerificationStatus.REJECTED) {
                    request.setStatus(RequestStatus.REJECTED);
                }
            } catch (IllegalArgumentException e) {
                throw new BadRequestException("Invalid verification status: " + verificationStatusStr);
            }
        }

        if (requestStatusStr != null) {
            try {
                RequestStatus rStatus = RequestStatus.valueOf(requestStatusStr.toUpperCase());
                request.setStatus(rStatus);
            } catch (IllegalArgumentException e) {
                throw new BadRequestException("Invalid request status: " + requestStatusStr);
            }
        }

        SupportRequest saved = supportRequestRepository.save(request);

        // Notify beneficiary
        notificationService.createNotification(
                request.getBeneficiary(),
                "Your support request '" + request.getTitle() + "' has been updated. Status: " + request.getStatus().name() + " (" + request.getVerificationStatus().name() + ")"
        );

        return mapToDetailDto(saved);
    }

    public List<SupportRequestDetailDto> getRequestsByBeneficiary(Long beneficiaryId) {
        return supportRequestRepository.findByBeneficiaryId(beneficiaryId).stream()
                .map(this::mapToDetailDto)
                .collect(Collectors.toList());
    }

    public List<SupportRequestDetailDto> searchAndFilterRequests(Long categoryId, String urgencyStr, String statusStr, String verificationStatusStr, String search) {
        UrgencyLevel urgency = null;
        if (urgencyStr != null && !urgencyStr.equalsIgnoreCase("ALL") && !urgencyStr.trim().isEmpty()) {
            urgency = UrgencyLevel.valueOf(urgencyStr.toUpperCase());
        }
        RequestStatus status = null;
        if (statusStr != null && !statusStr.equalsIgnoreCase("ALL") && !statusStr.trim().isEmpty()) {
            status = RequestStatus.valueOf(statusStr.toUpperCase());
        }
        VerificationStatus verificationStatus = null;
        if (verificationStatusStr != null && !verificationStatusStr.equalsIgnoreCase("ALL") && !verificationStatusStr.trim().isEmpty()) {
            verificationStatus = VerificationStatus.valueOf(verificationStatusStr.toUpperCase());
        }

        String searchPattern = (search == null || search.trim().isEmpty()) ? null : search.trim();

        return supportRequestRepository.searchRequests(categoryId, urgency, status, verificationStatus, searchPattern).stream()
                .map(this::mapToDetailDto)
                .collect(Collectors.toList());
    }

    public SupportRequestDetailDto getRequestById(Long id) {
        SupportRequest request = supportRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Support request not found: " + id));
        return mapToDetailDto(request);
    }

    public SupportRequest getRawRequestById(Long id) {
        return supportRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Support request not found: " + id));
    }

    public SupportRequestDetailDto mapToDetailDto(SupportRequest req) {
        String name = req.getBeneficiary().getEmail();
        Profile profile = profileRepository.findByUserId(req.getBeneficiary().getId()).orElse(null);
        if (profile != null) {
            name = profile.getName();
        }

        List<SupportRequestDetailDto.DocumentDto> docs = new ArrayList<>();
        if (req.getSupportingDocuments() != null) {
            docs = req.getSupportingDocuments().stream().map(doc ->
                    SupportRequestDetailDto.DocumentDto.builder()
                            .id(doc.getId())
                            .docType(doc.getDocType().name())
                            .fileUrl(doc.getFileUrl())
                            .fileName(doc.getFileName())
                            .uploadDate(doc.getUploadDate())
                            .build()
            ).collect(Collectors.toList());
        }

        List<SupportRequestDetailDto.OfferDto> offers = new ArrayList<>();
        if (req.getSupportOffers() != null) {
            offers = req.getSupportOffers().stream().map(off -> {
                String supporterName = off.getSupporter().getEmail();
                Profile supporterProfile = profileRepository.findByUserId(off.getSupporter().getId()).orElse(null);
                if (supporterProfile != null) {
                    supporterName = supporterProfile.getName();
                }
                return SupportRequestDetailDto.OfferDto.builder()
                        .id(off.getId())
                        .supporterId(off.getSupporter().getId())
                        .supporterName(supporterName)
                        .amountOrItem(off.getAmountOrItem())
                        .status(off.getStatus().name())
                        .message(off.getMessage())
                        .createdAt(off.getCreatedAt())
                        .build();
            }).collect(Collectors.toList());
        }

        return SupportRequestDetailDto.builder()
                .id(req.getId())
                .beneficiaryId(req.getBeneficiary().getId())
                .beneficiaryName(name)
                .beneficiaryEmail(req.getBeneficiary().getEmail())
                .categoryId(req.getCategory().getId())
                .categoryName(req.getCategory().getName())
                .title(req.getTitle())
                .description(req.getDescription())
                .requiredAmount(req.getRequiredAmount())
                .requiredItem(req.getRequiredItem())
                .urgencyLevel(req.getUrgencyLevel().name())
                .location(req.getLocation())
                .status(req.getStatus().name())
                .verificationStatus(req.getVerificationStatus().name())
                .createdAt(req.getCreatedAt())
                .updatedAt(req.getUpdatedAt())
                .documents(docs)
                .offers(offers)
                .build();
    }
}
