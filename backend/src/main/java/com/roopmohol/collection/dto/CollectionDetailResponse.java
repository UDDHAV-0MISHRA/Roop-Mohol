package com.roopmohol.collection.dto;

import com.roopmohol.product.dto.ProductResponse;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CollectionDetailResponse {
    private Long id;
    private String name;
    private String slug;
    private String description;
    private String bannerImageUrl;
    private Integer displayOrder;
    private Boolean isActive;
    private List<ProductResponse> products;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
