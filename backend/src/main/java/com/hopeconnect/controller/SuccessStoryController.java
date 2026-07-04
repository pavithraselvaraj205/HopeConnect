package com.hopeconnect.controller;

import com.hopeconnect.dto.SuccessStoryDto;
import com.hopeconnect.dto.response.ApiResponse;
import com.hopeconnect.service.SuccessStoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api")
public class SuccessStoryController {

    @Autowired
    private SuccessStoryService successStoryService;

    @GetMapping("/public/stories")
    public ResponseEntity<ApiResponse<List<SuccessStoryDto>>> getAllStories() {
        List<SuccessStoryDto> stories = successStoryService.getAllSuccessStories();
        return ResponseEntity.ok(new ApiResponse<>(true, "Success stories retrieved", stories));
    }

    @PostMapping("/admin/stories")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<SuccessStoryDto>> createStory(
            @RequestParam("requestId") Long requestId,
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam(value = "file", required = false) MultipartFile file) {
        SuccessStoryDto created = successStoryService.createSuccessStory(requestId, title, description, file);
        return ResponseEntity.ok(new ApiResponse<>(true, "Success story created successfully", created));
    }

    @DeleteMapping("/admin/stories/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> deleteStory(@PathVariable Long id) {
        successStoryService.deleteSuccessStory(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Success story deleted successfully", "Deleted"));
    }
}
