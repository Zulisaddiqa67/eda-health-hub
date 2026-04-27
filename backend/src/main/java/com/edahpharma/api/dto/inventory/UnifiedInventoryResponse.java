package com.edahpharma.api.dto.inventory;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UnifiedInventoryResponse {
    private String itemId;
    private String itemType; // MEDICINE or PRODUCT
    private String name;
    private String category;
    private BigDecimal price;
    private Integer stocks;
    private String imageUrl;
    private String barcode;
    private Boolean isPrescriptionRequired;
    private String status;
    private String brandName;
    private String dosageForm; // Null for simple products
    private String activeSalt; // Null for simple products
}
