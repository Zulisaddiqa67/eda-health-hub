package com.edahpharma.api.dto.order;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrderResponse {
    private Long id;
    private Long clientId;
    private Long pharmacyId;
    private BigDecimal totalAmount;
    private String status;
    private LocalDateTime createdAt;
    
    private List<OrderItemResponse> items;
}
