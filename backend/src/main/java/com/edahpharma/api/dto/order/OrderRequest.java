package com.edahpharma.api.dto.order;

import com.edahpharma.api.entity.enums.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrderRequest {
    private String pharmacyId;
    private String pickupDeliveryAddressId;
    private String destinationDeliveryAddressId;
    private OrderType orderType;
    private BigDecimal price;
    private BigDecimal tax;
    private BigDecimal deliveryFee;
    private BigDecimal platformFee;
    private BigDecimal discount;
    private BigDecimal totalOrderAmount;
    private PaymentMethod paymentMethod;
    private List<OrderItemRequest> items;
}
