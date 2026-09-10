package com.roopmohol.enquiry.repository;

import com.roopmohol.enquiry.entity.ProductEnquiry;
import com.roopmohol.enquiry.enums.EnquiryStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EnquiryRepository extends JpaRepository<ProductEnquiry, Long> {
    Page<ProductEnquiry> findByStatusOrderByCreatedAtDesc(EnquiryStatus status, Pageable pageable);
    Page<ProductEnquiry> findAllByOrderByCreatedAtDesc(Pageable pageable);
    List<ProductEnquiry> findTop5ByOrderByCreatedAtDesc();

    long countByStatus(EnquiryStatus status);
}
