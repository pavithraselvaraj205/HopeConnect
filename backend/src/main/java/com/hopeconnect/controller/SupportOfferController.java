package com.hopeconnect.controller;

import com.hopeconnect.dto.SupportOfferCreateDto;
import com.hopeconnect.dto.SupportOfferDto;
import com.hopeconnect.dto.response.ApiResponse;
import com.hopeconnect.security.UserPrincipal;
import com.hopeconnect.service.SupportOfferService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class SupportOfferController {

    @Autowired
    private SupportOfferService supportOfferService;

    @PostMapping("/requests/{requestId}/offers")
    @PreAuthorize("hasRole('SUPPORTER')")
    public ResponseEntity<ApiResponse<SupportOfferDto>> offerHelp(
            @PathVariable Long requestId,
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @Valid @RequestBody SupportOfferCreateDto createDto) {
        SupportOfferDto offer = supportOfferService.createOffer(userPrincipal.getId(), requestId, createDto);
        return ResponseEntity.ok(new ApiResponse<>(true, "Support offer submitted successfully", offer));
    }

    @GetMapping("/offers/my")
    @PreAuthorize("hasRole('SUPPORTER')")
    public ResponseEntity<ApiResponse<List<SupportOfferDto>>> getMyOffers(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        List<SupportOfferDto> offers = supportOfferService.getOffersForSupporter(userPrincipal.getId());
        return ResponseEntity.ok(new ApiResponse<>(true, "Offers retrieved successfully", offers));
    }

    @GetMapping("/requests/{requestId}/offers")
    @PreAuthorize("hasRole('BENEFICIARY')")
    public ResponseEntity<ApiResponse<List<SupportOfferDto>>> getOffersForRequest(
            @PathVariable Long requestId,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        List<SupportOfferDto> offers = supportOfferService.getOffersForRequest(requestId, userPrincipal.getId());
        return ResponseEntity.ok(new ApiResponse<>(true, "Offers for request retrieved", offers));
    }

    @PutMapping("/offers/{offerId}/status")
    public ResponseEntity<ApiResponse<SupportOfferDto>> updateOfferStatus(
            @PathVariable Long offerId,
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @RequestParam String status) {
        SupportOfferDto offer = supportOfferService.updateOfferStatus(offerId, userPrincipal.getId(), status);
        return ResponseEntity.ok(new ApiResponse<>(true, "Offer status updated successfully", offer));
    }
}
