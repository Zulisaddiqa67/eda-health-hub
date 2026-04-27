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
public class PharmacyStockPrice {
    private String pharmacyId;
    private String itemId;
    private String itemType; // MEDICINE or PRODUCT
    private Integer stocks;
    private BigDecimal price;
    private String createdBy;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
