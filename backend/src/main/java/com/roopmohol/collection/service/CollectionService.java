package com.roopmohol.collection.service;

import com.roopmohol.collection.dto.CollectionDetailResponse;
import com.roopmohol.collection.dto.CollectionRequest;
import com.roopmohol.collection.dto.CollectionResponse;

import java.util.List;

public interface CollectionService {
    List<CollectionResponse> getPublicCollections();
    CollectionDetailResponse getCollectionBySlug(String slug);
    CollectionDetailResponse getCollectionById(Long id);

    // Admin
    List<CollectionResponse> getAllCollectionsAdmin();
    CollectionDetailResponse createCollection(CollectionRequest request);
    CollectionDetailResponse updateCollection(Long id, CollectionRequest request);
    void deleteCollection(Long id);
}
