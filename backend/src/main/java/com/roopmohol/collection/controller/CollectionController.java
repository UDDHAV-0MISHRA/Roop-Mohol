package com.roopmohol.collection.controller;

import com.roopmohol.collection.dto.CollectionDetailResponse;
import com.roopmohol.collection.dto.CollectionResponse;
import com.roopmohol.collection.service.CollectionService;
import com.roopmohol.common.dto.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/collections")
@RequiredArgsConstructor
public class CollectionController {

    private final CollectionService collectionService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<CollectionResponse>>> getCollections() {
        return ResponseEntity.ok(ApiResponse.success(collectionService.getPublicCollections(), "Collections retrieved"));
    }

    @GetMapping("/slug/{slug}")
    public ResponseEntity<ApiResponse<CollectionDetailResponse>> getCollectionBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(ApiResponse.success(collectionService.getCollectionBySlug(slug), "Collection details retrieved"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CollectionDetailResponse>> getCollectionById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(collectionService.getCollectionById(id), "Collection details retrieved"));
    }
}
