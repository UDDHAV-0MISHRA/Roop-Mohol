package com.roopmohol.collection.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CollectionResponse {
    private Long id;
    private String name;
    private String slug;
    private String description;
    private String bannerImageUrl;
    private Integer displayOrder;
    private Boolean isActive;
    private int productCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
