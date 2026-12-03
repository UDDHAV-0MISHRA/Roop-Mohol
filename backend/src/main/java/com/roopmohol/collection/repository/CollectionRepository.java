package com.roopmohol.collection.repository;

import com.roopmohol.collection.entity.Collection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CollectionRepository extends JpaRepository<Collection, Long> {
    Optional<Collection> findBySlug(String slug);
    List<Collection> findByIsActiveTrueOrderByDisplayOrderAsc();
    List<Collection> findAllByOrderByDisplayOrderAscIdAsc();
    List<Collection> findAllByOrderByDisplayOrderAsc();
    boolean existsBySlug(String slug);
    boolean existsBySlugAndIdNot(String slug, Long id);
}
