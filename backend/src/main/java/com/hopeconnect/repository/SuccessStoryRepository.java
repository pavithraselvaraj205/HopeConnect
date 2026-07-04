package com.hopeconnect.repository;

import com.hopeconnect.entity.SuccessStory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface SuccessStoryRepository extends JpaRepository<SuccessStory, Long> {
    Optional<SuccessStory> findBySupportRequestId(Long supportRequestId);
}
