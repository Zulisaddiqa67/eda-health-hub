package com.edahpharma.api.dto.stock;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class StockUpdateRequest {
    private String pharmacyId; // Required for Super Admin, optional otherwise
    private String itemId;
    private String itemType;
    private Integer stocks;
    private BigDecimal price;
}
