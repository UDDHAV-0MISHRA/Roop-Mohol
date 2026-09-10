package com.roopmohol.collection.controller;

import com.roopmohol.collection.dto.CollectionDetailResponse;
import com.roopmohol.collection.dto.CollectionRequest;
import com.roopmohol.collection.dto.CollectionResponse;
import com.roopmohol.collection.service.CollectionService;
import com.roopmohol.common.dto.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/collections")
@RequiredArgsConstructor
public class AdminCollectionController {

    private final CollectionService collectionService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<CollectionResponse>>> getAllCollections() {
        return ResponseEntity.ok(ApiResponse.success(collectionService.getAllCollectionsAdmin(), "Admin collections retrieved"));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CollectionDetailResponse>> createCollection(@Valid @RequestBody CollectionRequest request) {
        CollectionDetailResponse response = collectionService.createCollection(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(response, "Collection created successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CollectionDetailResponse>> updateCollection(
            @PathVariable Long id,
            @Valid @RequestBody CollectionRequest request
    ) {
        CollectionDetailResponse response = collectionService.updateCollection(id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Collection updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCollection(@PathVariable Long id) {
        collectionService.deleteCollection(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Collection deleted successfully"));
    }
}
