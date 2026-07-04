package com.hopeconnect.service;

import com.hopeconnect.dto.SupportOfferCreateDto;
import com.hopeconnect.dto.SupportOfferDto;
import com.hopeconnect.entity.*;
import com.hopeconnect.exception.BadRequestException;
import com.hopeconnect.exception.ResourceNotFoundException;
import com.hopeconnect.repository.ProfileRepository;
import com.hopeconnect.repository.SupportOfferRepository;
import com.hopeconnect.repository.SupportRequestRepository;
import com.hopeconnect.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SupportOfferService {

    @Autowired
    private SupportOfferRepository supportOfferRepository;

    @Autowired
    private SupportRequestRepository supportRequestRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private NotificationService notificationService;

    @Transactional
    public SupportOfferDto createOffer(Long supporterId, Long requestId, SupportOfferCreateDto createDto) {
        User supporter = userRepository.findById(supporterId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + supporterId));

        SupportRequest request = supportRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Request not found: " + requestId));

        if (request.getStatus() == RequestStatus.FULFILLED) {
            throw new BadRequestException("This request has already been fulfilled.");
        }

        if (request.getVerificationStatus() != VerificationStatus.VERIFIED) {
            throw new BadRequestException("Cannot offer help to an unverified request.");
        }

        // Prevent beneficiary offering help to themselves
        if (request.getBeneficiary().getId().equals(supporterId)) {
            throw new BadRequestException("You cannot offer support to your own request.");
        }

        SupportOffer offer = new SupportOffer();
        offer.setSupporter(supporter);
        offer.setSupportRequest(request);
        offer.setAmountOrItem(createDto.getAmountOrItem());
        offer.setStatus(OfferStatus.PENDING);
        offer.setMessage(createDto.getMessage());

        SupportOffer saved = supportOfferRepository.save(offer);

        // Notify beneficiary
        notificationService.createNotification(
                request.getBeneficiary(),
                "A supporter has offered help for your request '" + request.getTitle() + "': " + offer.getAmountOrItem()
        );

        return mapToDto(saved);
    }

    @Transactional
    public SupportOfferDto updateOfferStatus(Long offerId, Long userId, String statusStr) {
        SupportOffer offer = supportOfferRepository.findById(offerId)
                .orElseThrow(() -> new ResourceNotFoundException("Support offer not found: " + offerId));

        OfferStatus nextStatus;
        try {
            nextStatus = OfferStatus.valueOf(statusStr.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid status: " + statusStr);
        }

        SupportRequest request = offer.getSupportRequest();

        // Security check
        boolean isBeneficiary = request.getBeneficiary().getId().equals(userId);
        boolean isSupporter = offer.getSupporter().getId().equals(userId);

        if (nextStatus == OfferStatus.ACCEPTED || nextStatus == OfferStatus.REJECTED) {
            if (!isBeneficiary) {
                throw new BadRequestException("Only the request beneficiary can accept or reject offers.");
            }
        } else if (nextStatus == OfferStatus.COMPLETED) {
            if (!isBeneficiary && !isSupporter) {
                throw new BadRequestException("Only the beneficiary or supporter can mark the offer as completed.");
            }
        }

        offer.setStatus(nextStatus);
        SupportOffer saved = supportOfferRepository.save(offer);

        // If completed, check if we should auto-mark the request as fulfilled
        if (nextStatus == OfferStatus.COMPLETED) {
            request.setStatus(RequestStatus.FULFILLED);
            supportRequestRepository.save(request);
            
            // Notify supporter
            notificationService.createNotification(
                    offer.getSupporter(),
                    "The beneficiary has marked your contribution for '" + request.getTitle() + "' as successfully completed!"
            );
        } else {
            // Notify supporter of accept/reject
            notificationService.createNotification(
                    offer.getSupporter(),
                    "Your offer of support for '" + request.getTitle() + "' was " + nextStatus.name().toLowerCase() + " by the beneficiary."
            );
        }

        return mapToDto(saved);
    }

    public List<SupportOfferDto> getOffersForSupporter(Long supporterId) {
        return supportOfferRepository.findBySupporterId(supporterId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public List<SupportOfferDto> getOffersForRequest(Long requestId, Long beneficiaryId) {
        SupportRequest request = supportRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Request not found: " + requestId));

        if (!request.getBeneficiary().getId().equals(beneficiaryId)) {
            throw new BadRequestException("You are not authorized to view offers for this request.");
        }

        return supportOfferRepository.findBySupportRequestId(requestId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public SupportOfferDto mapToDto(SupportOffer offer) {
        String supporterName = offer.getSupporter().getEmail();
        Profile supporterProfile = profileRepository.findByUserId(offer.getSupporter().getId()).orElse(null);
        if (supporterProfile != null) {
            supporterName = supporterProfile.getName();
        }
        return SupportOfferDto.builder()
                .id(offer.getId())
                .supporterId(offer.getSupporter().getId())
                .supporterName(supporterName)
                .requestId(offer.getSupportRequest().getId())
                .requestTitle(offer.getSupportRequest().getTitle())
                .categoryName(offer.getSupportRequest().getCategory().getName())
                .amountOrItem(offer.getAmountOrItem())
                .status(offer.getStatus().name())
                .message(offer.getMessage())
                .createdAt(offer.getCreatedAt())
                .build();
    }
}
