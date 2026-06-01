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
public class StockLedgerEntry {
    private String ledgerId;
    private String productId;
    private String productVariantId;
    private String branchId;
    private String operationType;
    private BigDecimal quantityChanged;
    private BigDecimal stockBefore;
    private BigDecimal stockAfter;
    private BigDecimal price;
    private String remarks;
    private String createdBy;
    private LocalDateTime createdAt;
}
