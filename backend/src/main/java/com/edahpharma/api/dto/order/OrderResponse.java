package com.edahpharma.api.dto.order;

import com.edahpharma.api.entity.enums.*;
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
    private String id;
    private String userId;
    private String pharmacyId;
    private String pickupDeliveryAddressId;
    private String destinationDeliveryAddressId;
    private String deliveryRiderId;
    private OrderType orderType;
    private BigDecimal price;
    private BigDecimal tax;
    private BigDecimal deliveryFee;
    private BigDecimal platformFee;
    private BigDecimal discount;
    private BigDecimal totalOrderAmount;
    private OrderStatus orderStatus;
    private PaymentStatus paymentStatus;
    private PaymentMethod paymentMethod;
    private String otpCode;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<OrderItemResponse> items;
}
