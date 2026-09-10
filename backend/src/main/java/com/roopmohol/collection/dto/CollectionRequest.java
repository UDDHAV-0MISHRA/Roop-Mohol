package com.roopmohol.collection.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CollectionRequest {
    @NotBlank(message = "Collection name is required")
    private String name;

    private String slug;
    private String description;
    private String bannerImageUrl;
    private Integer displayOrder;
    private Boolean isActive;
    private List<Long> productIds;
}
