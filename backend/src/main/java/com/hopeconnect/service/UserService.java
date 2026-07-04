package com.hopeconnect.service;

import com.hopeconnect.dto.ProfileUpdateDto;
import com.hopeconnect.dto.RegisterRequest;
import com.hopeconnect.dto.UserProfileDto;
import com.hopeconnect.entity.*;
import com.hopeconnect.exception.BadRequestException;
import com.hopeconnect.exception.ResourceNotFoundException;
import com.hopeconnect.repository.ProfileRepository;
import com.hopeconnect.repository.RoleRepository;
import com.hopeconnect.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private FileUploadService fileUploadService;

    @Transactional
    public User registerUser(RegisterRequest registerRequest) {
        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new BadRequestException("Email address already in use.");
        }

        // Auto-seed roles if empty
        seedRolesIfEmpty();

        // Resolve role
        RoleType targetRoleType;
        try {
            targetRoleType = RoleType.valueOf("ROLE_" + registerRequest.getRole().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid role. Must be BENEFICIARY or SUPPORTER.");
        }

        Role userRole = roleRepository.findByName(targetRoleType)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found: " + targetRoleType));

        // Create User
        User user = new User();
        user.setEmail(registerRequest.getEmail());
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        user.setRoles(Collections.singleton(userRole));
        user.setEnabled(true);
        User savedUser = userRepository.save(user);

        // Create Profile
        Profile profile = Profile.builder()
                .user(savedUser)
                .name(registerRequest.getName())
                .verified(targetRoleType == RoleType.ROLE_SUPPORTER) // Supporters are verified by default for simplicity, Beneficiaries verified by admin
                .build();
        profileRepository.save(profile);

        return savedUser;
    }

    private void seedRolesIfEmpty() {
        if (roleRepository.count() == 0) {
            for (RoleType type : RoleType.values()) {
                Role role = new Role();
                role.setName(type);
                roleRepository.save(role);
            }
            // Seed default admin user
            if (!userRepository.existsByEmail("admin@hopeconnect.com")) {
                Role adminRole = roleRepository.findByName(RoleType.ROLE_ADMIN).orElse(null);
                User admin = new User();
                admin.setEmail("admin@hopeconnect.com");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRoles(Collections.singleton(adminRole));
                admin.setEnabled(true);
                User savedAdmin = userRepository.save(admin);

                Profile profile = Profile.builder()
                        .user(savedAdmin)
                        .name("System Administrator")
                        .verified(true)
                        .build();
                profileRepository.save(profile);
            }
        }
    }

    public UserProfileDto getProfileByUserId(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        Profile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found for user: " + userId));

        return mapToProfileDto(user, profile);
    }

    @Transactional
    public UserProfileDto updateProfile(Long userId, ProfileUpdateDto updateDto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        Profile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found for user: " + userId));

        profile.setName(updateDto.getName());
        profile.setPhone(updateDto.getPhone());
        profile.setAddress(updateDto.getAddress());
        profile.setCity(updateDto.getCity());
        profile.setState(updateDto.getState());
        profile.setCountry(updateDto.getCountry());
        profile.setOccupation(updateDto.getOccupation());
        profile.setBio(updateDto.getBio());

        Profile updatedProfile = profileRepository.save(profile);
        return mapToProfileDto(user, updatedProfile);
    }

    @Transactional
    public UserProfileDto uploadProfilePhoto(Long userId, MultipartFile file) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        Profile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found for user: " + userId));

        // Delete old photo if exists
        if (profile.getPhotoPublicId() != null) {
            fileUploadService.deleteFile(profile.getPhotoPublicId());
        }

        Map<String, String> uploadResult = fileUploadService.uploadFile(file, "profiles");
        profile.setPhotoUrl(uploadResult.get("url"));
        profile.setPhotoPublicId(uploadResult.get("public_id"));

        Profile updatedProfile = profileRepository.save(profile);
        return mapToProfileDto(user, updatedProfile);
    }

    @Transactional
    public void verifyUserProfile(Long userId, boolean verified) {
        Profile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found for user: " + userId));
        profile.setVerified(verified);
        profileRepository.save(profile);
    }

    @Transactional
    public void setUserStatus(Long userId, boolean enabled) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        user.setEnabled(enabled);
        userRepository.save(user);
    }

    public List<UserProfileDto> getAllUsers() {
        // Automatically seed roles on list if empty
        seedRolesIfEmpty();

        return userRepository.findAll().stream().map(user -> {
            Profile profile = profileRepository.findByUserId(user.getId()).orElse(null);
            if (profile == null) {
                profile = Profile.builder().user(user).name("User").build();
                profileRepository.save(profile);
            }
            return mapToProfileDto(user, profile);
        }).collect(Collectors.toList());
    }

    private UserProfileDto mapToProfileDto(User user, Profile profile) {
        return UserProfileDto.builder()
                .userId(user.getId())
                .email(user.getEmail())
                .roles(user.getRoles().stream().map(role -> role.getName().name()).collect(Collectors.toList()))
                .name(profile.getName())
                .photoUrl(profile.getPhotoUrl())
                .photoPublicId(profile.getPhotoPublicId())
                .phone(profile.getPhone())
                .address(profile.getAddress())
                .city(profile.getCity())
                .state(profile.getState())
                .country(profile.getCountry())
                .occupation(profile.getOccupation())
                .bio(profile.getBio())
                .verified(profile.isVerified())
                .build();
    }
}
