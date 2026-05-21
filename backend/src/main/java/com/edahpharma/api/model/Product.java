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
    private String productSku;
    private String productType; // MEDICINE, DEVICE, SUPPLY, WELLNESS
    private String categoryId;
    private String categoryName;
    private String brandName;
    private String manufacturer;
    private String activeSalt;
    private String saltStrength;
    private String dosageForm;
    private String packSize;
    private String description;
    private String imageUrl;
    private String fileId;
    private String barcode;
    private BigDecimal discountPrice;
    private Boolean isPrescriptionRequired;
    private String status; // ACTIVE, INACTIVE, OUT_OF_STOCK
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String createdBy;

    // Derived from branches_stock_price (item_type = PRODUCT)
    private BigDecimal price;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private Integer stockQuantity;
    private Integer minStockLevel;

    // Variant metadata
    private String parentProductId;
    private String parentProductName;
}
