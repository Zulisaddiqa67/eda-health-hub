package com.edahpharma.api.dto.order;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrderItemRequest {
    private String orderItemType; // medcine, product
    private String itemId;
    private Integer quantity;
    private BigDecimal tax;
}
