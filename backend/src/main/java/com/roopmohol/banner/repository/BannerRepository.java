package com.roopmohol.banner.repository;

import com.roopmohol.banner.entity.HomepageBanner;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BannerRepository extends JpaRepository<HomepageBanner, Long> {
    List<HomepageBanner> findByIsActiveTrueOrderByDisplayOrderAsc();
    List<HomepageBanner> findAllByOrderByDisplayOrderAscIdAsc();
    List<HomepageBanner> findAllByOrderByDisplayOrderAsc();
}
