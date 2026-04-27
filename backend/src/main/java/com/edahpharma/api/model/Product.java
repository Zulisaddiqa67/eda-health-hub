package com.edahpharma.api.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {
    private String productId;
    private String productName;
    private String productType; // MEDICINE, DEVICE, SUPPLY, WELLNESS
    private String categoryId;  // UUID - references categories.category_id
    private String brandName;
    private String manufacturer;
    private String description;
    private BigDecimal price;
    private BigDecimal discountPrice;
    private Integer stockQuantity;
    private String imageUrl;
    private String barcode;
    private Boolean isPrescriptionRequired;
    private String status; // ACTIVE, INACTIVE, OUT_OF_STOCK
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String createdBy;
}
