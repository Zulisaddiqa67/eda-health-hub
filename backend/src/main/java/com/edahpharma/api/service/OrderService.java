package com.edahpharma.api.service;

import com.edahpharma.api.dto.order.OrderItemRequest;
import com.edahpharma.api.dto.order.OrderItemResponse;
import com.edahpharma.api.dto.order.OrderRequest;
import com.edahpharma.api.dto.order.OrderResponse;
import com.edahpharma.api.entity.User;
import com.edahpharma.api.entity.enums.OrderStatus;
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
import java.util.Random;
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

        // Get Pharmacy ID from request
        Long pharmacyId = request.getPharmacyId();
        
        List<OrderItem> items = new ArrayList<>();
        BigDecimal totalAmount = BigDecimal.ZERO;
        
        for (OrderItemRequest itemRequest : request.getItems()) {
            Medicine medicine = medicineRepository.findById(itemRequest.getMedicineId())
                    .orElseThrow(() -> new ResourceNotFoundException("Medicine not found: " + itemRequest.getMedicineId()));
            
            // Generate snapshot of price
            BigDecimal itemTotal = medicine.getPrice().multiply(new BigDecimal(itemRequest.getQuantity()));
            totalAmount = totalAmount.add(itemTotal);
            
            OrderItem orderItem = OrderItem.builder()
                    .medicineId(medicine.getId())
                    .medicineName(medicine.getName())
                    .quantity(itemRequest.getQuantity())
                    .unitPrice(medicine.getPrice())
                    .totalPrice(itemTotal)
                    .build();
            items.add(orderItem);
        }

        Order order = Order.builder()
                .clientId(client.getId())
                .pharmacyId(pharmacyId)
                .totalAmount(totalAmount)
                .status(OrderStatus.CREATED)
                .otpCode(generateOtp())
                .items(items)
                .build();
                
        Order savedOrder = orderRepository.save(order);
        return mapToResponse(savedOrder);
    }

    public OrderResponse getOrderById(Long id) {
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
    
    private String generateOtp() {
        Random random = new Random();
        int otp = 100000 + random.nextInt(900000);
        return String.valueOf(otp);
    }

    private OrderResponse mapToResponse(Order order) {
        List<OrderItemResponse> itemResponses = new ArrayList<>();
        if (order.getItems() != null) {
            itemResponses = order.getItems().stream().map(item -> OrderItemResponse.builder()
                    .id(item.getId())
                    .medicineId(item.getMedicineId())
                    .medicineName(item.getMedicineName())
                    .quantity(item.getQuantity())
                    .unitPrice(item.getUnitPrice())
                    .totalPrice(item.getTotalPrice())
                    .build()).collect(Collectors.toList());
        }

        return OrderResponse.builder()
                .id(order.getId())
                .clientId(order.getClientId())
                .pharmacyId(order.getPharmacyId())
                .totalAmount(order.getTotalAmount())
                .status(order.getStatus().name())
                .createdAt(order.getCreatedAt())
                .items(itemResponses)
                .build();
    }
}
