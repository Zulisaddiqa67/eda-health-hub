package com.edahpharma.api.service;

import com.edahpharma.api.dto.order.OrderItemRequest;
import com.edahpharma.api.dto.order.OrderItemResponse;
import com.edahpharma.api.dto.order.OrderRequest;
import com.edahpharma.api.dto.order.OrderResponse;
import com.edahpharma.api.entity.User;
import com.edahpharma.api.entity.enums.*;
import com.edahpharma.api.exception.ResourceNotFoundException;
import com.edahpharma.api.model.Medicine;
import com.edahpharma.api.model.Order;
import com.edahpharma.api.model.OrderItem;
import com.edahpharma.api.repository.MedicineRepository;
import com.edahpharma.api.repository.OrderRepository;
import com.edahpharma.api.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final MedicineRepository medicineRepository;
    private final UserRepository userRepository;

    @Transactional
    public OrderResponse createOrder(String clientEmail, OrderRequest request) {
        User client = userRepository.findByEmail(clientEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Client not found"));

        List<OrderItem> items = new ArrayList<>();
        BigDecimal itemsPrice = BigDecimal.ZERO;
        
        if (request.getItems() != null) {
            for (OrderItemRequest itemRequest : request.getItems()) {
                // Currently only medicine supported in this logic, could expand to Product later
                Medicine medicine = medicineRepository.findById(itemRequest.getItemId())
                        .orElseThrow(() -> new ResourceNotFoundException("Item not found: " + itemRequest.getItemId()));
                
                BigDecimal itemTotal = medicine.getPrice().multiply(new BigDecimal(itemRequest.getQuantity()));
                itemsPrice = itemsPrice.add(itemTotal);
                
                OrderItem orderItem = OrderItem.builder()
                        .orderItemType(itemRequest.getOrderItemType() != null ? itemRequest.getOrderItemType() : "medcine")
                        .itemId(medicine.getId())
                        .quantity(itemRequest.getQuantity())
                        .unitPrice(medicine.getPrice())
                        .tax(itemRequest.getTax() != null ? itemRequest.getTax() : BigDecimal.ZERO)
                        .totalPrice(itemTotal)
                        .build();
                items.add(orderItem);
            }
        }

        BigDecimal price = request.getPrice() != null ? request.getPrice() : itemsPrice;

        Order order = Order.builder()
                .userId(client.getId())
                .pharmacyId(request.getPharmacyId())
                .pickupDeliveryAddressId(request.getPickupDeliveryAddressId())
                .destinationDeliveryAddressId(request.getDestinationDeliveryAddressId())
                .orderType(request.getOrderType() != null ? request.getOrderType() : OrderType.PRODUCTS)
                .price(price)
                .tax(request.getTax() != null ? request.getTax() : BigDecimal.ZERO)
                .deliveryFee(request.getDeliveryFee() != null ? request.getDeliveryFee() : BigDecimal.ZERO)
                .platformFee(request.getPlatformFee() != null ? request.getPlatformFee() : BigDecimal.ZERO)
                .discount(request.getDiscount() != null ? request.getDiscount() : BigDecimal.ZERO)
                .totalOrderAmount(request.getTotalOrderAmount() != null ? request.getTotalOrderAmount() : price)
                .orderStatus(OrderStatus.PENDING)
                .paymentStatus(PaymentStatus.PENDING)
                .paymentMethod(request.getPaymentMethod())
                .items(items)
                .build();
                
        Order savedOrder = orderRepository.save(order);
        return mapToResponse(savedOrder);
    }

    public OrderResponse getOrderById(String id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + id));
        return mapToResponse(order);
    }

    public List<OrderResponse> getClientOrders(String clientEmail) {
        User client = userRepository.findByEmail(clientEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Client not found"));
        return orderRepository.findByClientId(client.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private OrderResponse mapToResponse(Order order) {
        List<OrderItemResponse> itemResponses = new ArrayList<>();
        if (order.getItems() != null) {
            itemResponses = order.getItems().stream().map(item -> OrderItemResponse.builder()
                    .orderItemId(item.getOrderItemId())
                    .orderId(item.getOrderId())
                    .orderItemType(item.getOrderItemType())
                    .itemId(item.getItemId())
                    .quantity(item.getQuantity())
                    .tax(item.getTax())
                    .unitPrice(item.getUnitPrice())
                    .totalPrice(item.getTotalPrice())
                    .createdAt(item.getCreatedAt())
                    .build()).collect(Collectors.toList());
        }

        return OrderResponse.builder()
                .id(order.getId())
                .userId(order.getUserId())
                .pharmacyId(order.getPharmacyId())
                .pickupDeliveryAddressId(order.getPickupDeliveryAddressId())
                .destinationDeliveryAddressId(order.getDestinationDeliveryAddressId())
                .deliveryRiderId(order.getDeliveryRiderId())
                .orderType(order.getOrderType())
                .price(order.getPrice())
                .tax(order.getTax())
                .deliveryFee(order.getDeliveryFee())
                .platformFee(order.getPlatformFee())
                .discount(order.getDiscount())
                .totalOrderAmount(order.getTotalOrderAmount())
                .orderStatus(order.getOrderStatus())
                .paymentStatus(order.getPaymentStatus())
                .paymentMethod(order.getPaymentMethod())
                .createdAt(order.getCreatedAt())
                .updatedAt(order.getUpdatedAt())
                .items(itemResponses)
                .build();
    }
}
