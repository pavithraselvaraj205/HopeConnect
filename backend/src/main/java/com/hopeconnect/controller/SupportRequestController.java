package com.hopeconnect.controller;

import com.hopeconnect.dto.SupportRequestCreateDto;
import com.hopeconnect.dto.SupportRequestDetailDto;
import com.hopeconnect.dto.DashboardStatsDto;
import com.hopeconnect.dto.response.ApiResponse;
import com.hopeconnect.security.UserPrincipal;
import com.hopeconnect.service.SupportRequestService;
import com.hopeconnect.service.DashboardService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api")
public class SupportRequestController {

    @Autowired
    private SupportRequestService supportRequestService;

    @Autowired
    private DashboardService dashboardService;

    @PostMapping("/requests")
    @PreAuthorize("hasRole('BENEFICIARY')")
    public ResponseEntity<ApiResponse<SupportRequestDetailDto>> createRequest(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @Valid @RequestBody SupportRequestCreateDto createDto) {
        SupportRequestDetailDto detail = supportRequestService.createRequest(userPrincipal.getId(), createDto);
        return ResponseEntity.ok(new ApiResponse<>(true, "Support request created successfully", detail));
    }

    @PutMapping("/requests/{id}")
    @PreAuthorize("hasRole('BENEFICIARY')")
    public ResponseEntity<ApiResponse<SupportRequestDetailDto>> updateRequest(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @Valid @RequestBody SupportRequestCreateDto updateDto) {
        SupportRequestDetailDto detail = supportRequestService.updateRequest(id, userPrincipal.getId(), updateDto);
        return ResponseEntity.ok(new ApiResponse<>(true, "Support request updated successfully", detail));
    }

    @DeleteMapping("/requests/{id}")
    @PreAuthorize("hasRole('BENEFICIARY')")
    public ResponseEntity<ApiResponse<String>> deleteRequest(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        supportRequestService.deleteRequest(id, userPrincipal.getId());
        return ResponseEntity.ok(new ApiResponse<>(true, "Support request deleted successfully", "Request deleted"));
    }

    @PostMapping("/requests/{id}/documents")
    @PreAuthorize("hasRole('BENEFICIARY')")
    public ResponseEntity<ApiResponse<SupportRequestDetailDto>> uploadDocument(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @RequestParam("docType") String docType,
            @RequestParam("file") MultipartFile file) {
        SupportRequestDetailDto detail = supportRequestService.addDocument(id, userPrincipal.getId(), docType, file);
        return ResponseEntity.ok(new ApiResponse<>(true, "Document uploaded successfully", detail));
    }

    @GetMapping("/requests/my")
    @PreAuthorize("hasRole('BENEFICIARY')")
    public ResponseEntity<ApiResponse<List<SupportRequestDetailDto>>> getMyRequests(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        List<SupportRequestDetailDto> requests = supportRequestService.getRequestsByBeneficiary(userPrincipal.getId());
        return ResponseEntity.ok(new ApiResponse<>(true, "My requests retrieved successfully", requests));
    }

    @GetMapping("/public/requests")
    public ResponseEntity<ApiResponse<List<SupportRequestDetailDto>>> browseRequests(
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String urgency,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String verificationStatus,
            @RequestParam(required = false) String search) {
        List<SupportRequestDetailDto> requests = supportRequestService.searchAndFilterRequests(
                categoryId, urgency, status, verificationStatus, search);
        return ResponseEntity.ok(new ApiResponse<>(true, "Requests retrieved successfully", requests));
    }

    @GetMapping("/public/requests/{id}")
    public ResponseEntity<ApiResponse<SupportRequestDetailDto>> getRequestDetail(@PathVariable Long id) {
        SupportRequestDetailDto detail = supportRequestService.getRequestById(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Request detail retrieved", detail));
    }

    @PostMapping("/admin/requests/{id}/verify")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<SupportRequestDetailDto>> verifyRequest(
            @PathVariable Long id,
            @RequestParam(required = false) String verificationStatus,
            @RequestParam(required = false) String requestStatus) {
        SupportRequestDetailDto detail = supportRequestService.updateVerificationStatus(id, verificationStatus, requestStatus);
        return ResponseEntity.ok(new ApiResponse<>(true, "Verification status updated", detail));
    }

    @GetMapping("/admin/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<DashboardStatsDto>> getAdminStats() {
        DashboardStatsDto stats = dashboardService.getDashboardStats();
        return ResponseEntity.ok(new ApiResponse<>(true, "Stats retrieved successfully", stats));
    }
}
