package com.hopeconnect.dto;

import lombok.*;
import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardStatsDto {
    private long totalUsers;
    private long totalBeneficiaries;
    private long totalSupporters;
    private long pendingRequests;
    private long approvedRequests;
    private long rejectedRequests;
    private long fulfilledRequests;
    private long totalOffers;
    private long completedOffers;
    private Map<String, Long> categoryRequestCounts;
}
