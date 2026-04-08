package com.edahpharma.api.model;

import com.edahpharma.api.entity.enums.OrderStatus;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {

    private Long id;
    private Long clientId;
    private Long pharmacyId;
    private BigDecimal totalAmount;
    private OrderStatus status;
    private String otpCode;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    @Builder.Default
    private java.util.List<OrderItem> items = new java.util.ArrayList<>();

}
