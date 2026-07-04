package com.hopeconnect.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.hopeconnect.exception.BadRequestException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service
public class FileUploadService {

    @Autowired(required = false)
    private Cloudinary cloudinary;

    private final Path localUploadPath = Paths.get("uploads").toAbsolutePath().normalize();

    public FileUploadService() {
        try {
            Files.createDirectories(localUploadPath);
        } catch (IOException e) {
            throw new RuntimeException("Could not initialize local upload storage folder", e);
        }
    }

    public Map<String, String> uploadFile(MultipartFile file, String folderName) {
        if (file.isEmpty()) {
            throw new BadRequestException("Failed to upload empty file");
        }

        // 1. Cloudinary upload if available
        if (cloudinary != null) {
            try {
                Map<?, ?> uploadResult = cloudinary.uploader().upload(file.getBytes(),
                        ObjectUtils.asMap("folder", "hopeconnect/" + folderName));
                Map<String, String> response = new HashMap<>();
                response.put("url", (String) uploadResult.get("secure_url"));
                response.put("public_id", (String) uploadResult.get("public_id"));
                response.put("file_name", file.getOriginalFilename());
                return response;
            } catch (IOException e) {
                throw new BadRequestException("Failed to upload file to Cloudinary: " + e.getMessage());
            }
        }

        // 2. Local fallback upload
        try {
            String originalFileName = file.getOriginalFilename();
            String cleanFileName = originalFileName == null ? "file" : originalFileName.replaceAll("[^a-zA-Z0-9.-]", "_");
            String uniqueId = UUID.randomUUID().toString();
            String storedFileName = uniqueId + "_" + cleanFileName;
            
            Path targetLocation = this.localUploadPath.resolve(storedFileName);
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

            // Stored URL maps to public files endpoint
            String fileUrl = "/api/public/files/" + storedFileName;

            Map<String, String> response = new HashMap<>();
            response.put("url", fileUrl);
            response.put("public_id", storedFileName);
            response.put("file_name", originalFileName);
            return response;
        } catch (IOException e) {
            throw new BadRequestException("Failed to save file locally: " + e.getMessage());
        }
    }

    public void deleteFile(String publicId) {
        if (publicId == null || publicId.trim().isEmpty()) {
            return;
        }

        // 1. Cloudinary delete if available
        if (cloudinary != null) {
            try {
                cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());
                return;
            } catch (IOException e) {
                System.err.println("Failed to delete file from Cloudinary: " + e.getMessage());
                return;
            }
        }

        // 2. Local delete
        try {
            Path filePath = this.localUploadPath.resolve(publicId);
            Files.deleteIfExists(filePath);
        } catch (IOException e) {
            System.err.println("Failed to delete file locally: " + e.getMessage());
        }
    }

    public byte[] getLocalFile(String fileName) throws IOException {
        Path filePath = this.localUploadPath.resolve(fileName).normalize();
        if (!filePath.startsWith(localUploadPath)) {
            throw new BadRequestException("Access denied to requested file path");
        }
        return Files.readAllBytes(filePath);
    }
}
