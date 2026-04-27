package com.edahpharma.api.dto.product;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProductRequest {
    private String productName;
    private String productType;   // MEDICINE | DEVICE | SUPPLY | WELLNESS
    private String categoryId;    // UUID string matching categories table
    private String brandName;
    private String manufacturer;
    private String description;
    private String imageUrl;
    private BigDecimal price;
    private BigDecimal discountPrice;
    private Integer stockQuantity;
    private String barcode;
    private Boolean isPrescriptionRequired;
    private String status;        // ACTIVE | INACTIVE | OUT_OF_STOCK
}
