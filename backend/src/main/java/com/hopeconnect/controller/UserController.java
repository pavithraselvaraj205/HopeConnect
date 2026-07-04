package com.hopeconnect.controller;

import com.hopeconnect.dto.ProfileUpdateDto;
import com.hopeconnect.dto.UserProfileDto;
import com.hopeconnect.dto.response.ApiResponse;
import com.hopeconnect.security.UserPrincipal;
import com.hopeconnect.service.UserService;
import com.hopeconnect.service.FileUploadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private FileUploadService fileUploadService;

    @GetMapping("/users/profile")
    public ResponseEntity<ApiResponse<UserProfileDto>> getCurrentUserProfile(@AuthenticationPrincipal UserPrincipal userPrincipal) {
        UserProfileDto profile = userService.getProfileByUserId(userPrincipal.getId());
        return ResponseEntity.ok(new ApiResponse<>(true, "Profile retrieved successfully", profile));
    }

    @PutMapping("/users/profile")
    public ResponseEntity<ApiResponse<UserProfileDto>> updateCurrentUserProfile(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @RequestBody ProfileUpdateDto updateDto) {
        UserProfileDto profile = userService.updateProfile(userPrincipal.getId(), updateDto);
        return ResponseEntity.ok(new ApiResponse<>(true, "Profile updated successfully", profile));
    }

    @PostMapping("/users/profile/photo")
    public ResponseEntity<ApiResponse<UserProfileDto>> uploadProfilePhoto(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @RequestParam("file") MultipartFile file) {
        UserProfileDto profile = userService.uploadProfilePhoto(userPrincipal.getId(), file);
        return ResponseEntity.ok(new ApiResponse<>(true, "Profile photo updated successfully", profile));
    }

    @GetMapping("/admin/users")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<UserProfileDto>>> getAllUsers() {
        List<UserProfileDto> users = userService.getAllUsers();
        return ResponseEntity.ok(new ApiResponse<>(true, "All users retrieved successfully", users));
    }

    @PostMapping("/admin/users/{userId}/verify")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> verifyUserProfile(
            @PathVariable Long userId,
            @RequestParam boolean verified) {
        userService.verifyUserProfile(userId, verified);
        String msg = verified ? "User profile verified successfully" : "User profile unverified";
        return ResponseEntity.ok(new ApiResponse<>(true, msg, msg));
    }

    @PostMapping("/admin/users/{userId}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> setUserStatus(
            @PathVariable Long userId,
            @RequestParam boolean enabled) {
        userService.setUserStatus(userId, enabled);
        String msg = enabled ? "User account enabled" : "User account suspended";
        return ResponseEntity.ok(new ApiResponse<>(true, msg, msg));
    }

    @GetMapping("/public/files/{fileName:.+}")
    public ResponseEntity<byte[]> serveFile(@PathVariable String fileName) {
        try {
            byte[] fileBytes = fileUploadService.getLocalFile(fileName);
            HttpHeaders headers = new HttpHeaders();
            if (fileName.toLowerCase().endsWith(".pdf")) {
                headers.setContentType(MediaType.APPLICATION_PDF);
            } else if (fileName.toLowerCase().endsWith(".png")) {
                headers.setContentType(MediaType.IMAGE_PNG);
            } else {
                headers.setContentType(MediaType.IMAGE_JPEG);
            }
            return new ResponseEntity<>(fileBytes, headers, HttpStatus.OK);
        } catch (IOException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
