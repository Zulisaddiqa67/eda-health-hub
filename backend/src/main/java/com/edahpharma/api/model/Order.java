package com.edahpharma.api.model;

import com.edahpharma.api.entity.enums.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {

    private String id; // maps to order_id in SQL
    private String userId; // maps to user_id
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
    private String otpCode; // kept from previous mapping if still needed, otherwise can be removed
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    @Builder.Default
    private List<OrderItem> items = new ArrayList<>();

}
