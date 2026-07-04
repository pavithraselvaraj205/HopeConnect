package com.hopeconnect.service;

import com.hopeconnect.dto.DashboardStatsDto;
import com.hopeconnect.entity.Category;
import com.hopeconnect.entity.OfferStatus;
import com.hopeconnect.entity.RequestStatus;
import com.hopeconnect.entity.RoleType;
import com.hopeconnect.entity.SupportRequest;
import com.hopeconnect.repository.CategoryRepository;
import com.hopeconnect.repository.SupportOfferRepository;
import com.hopeconnect.repository.SupportRequestRepository;
import com.hopeconnect.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SupportRequestRepository supportRequestRepository;

    @Autowired
    private SupportOfferRepository supportOfferRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    public DashboardStatsDto getDashboardStats() {
        long totalUsers = userRepository.count();
        
        long totalBeneficiaries = userRepository.findAll().stream()
                .filter(u -> u.getRoles().stream().anyMatch(r -> r.getName() == RoleType.ROLE_BENEFICIARY))
                .count();

        long totalSupporters = userRepository.findAll().stream()
                .filter(u -> u.getRoles().stream().anyMatch(r -> r.getName() == RoleType.ROLE_SUPPORTER))
                .count();

        long pendingRequests = supportRequestRepository.countByStatus(RequestStatus.PENDING);
        long approvedRequests = supportRequestRepository.countByStatus(RequestStatus.APPROVED);
        long rejectedRequests = supportRequestRepository.countByStatus(RequestStatus.REJECTED);
        long fulfilledRequests = supportRequestRepository.countByStatus(RequestStatus.FULFILLED);

        long totalOffers = supportOfferRepository.count();
        long completedOffers = supportOfferRepository.findAll().stream()
                .filter(o -> o.getStatus() == OfferStatus.COMPLETED)
                .count();

        Map<String, Long> categoryRequestCounts = new HashMap<>();
        List<Category> categories = categoryRepository.findAll();
        List<SupportRequest> allRequests = supportRequestRepository.findAll();
        
        for (Category cat : categories) {
            long count = allRequests.stream()
                    .filter(req -> req.getCategory().getId().equals(cat.getId()))
                    .count();
            categoryRequestCounts.put(cat.getName(), count);
        }

        return DashboardStatsDto.builder()
                .totalUsers(totalUsers)
                .totalBeneficiaries(totalBeneficiaries)
                .totalSupporters(totalSupporters)
                .pendingRequests(pendingRequests)
                .approvedRequests(approvedRequests)
                .rejectedRequests(rejectedRequests)
                .fulfilledRequests(fulfilledRequests)
                .totalOffers(totalOffers)
                .completedOffers(completedOffers)
                .categoryRequestCounts(categoryRequestCounts)
                .build();
    }
}
