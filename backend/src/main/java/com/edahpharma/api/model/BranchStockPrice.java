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
public class BranchStockPrice {
    private String branchId;
    private String itemId;
    private String itemType; // MEDICINE or PRODUCT
    private String status; // ACTIVE, INACTIVE, OUT_OF_STOCK
    private Integer stocks;
    private BigDecimal price;
    private Integer minStock;
    private String createdBy;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
