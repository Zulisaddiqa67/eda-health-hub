package com.edahpharma.api.controller;

import com.edahpharma.api.dto.order.OrderRequest;
import com.edahpharma.api.dto.order.OrderResponse;
import com.edahpharma.api.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(@RequestBody OrderRequest request, Authentication authentication) {
        String clientEmail = authentication.getName();
        return new ResponseEntity<>(orderService.createOrder(clientEmail, request), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<OrderResponse>> getClientOrders(Authentication authentication) {
        String clientEmail = authentication.getName();
        return ResponseEntity.ok(orderService.getClientOrders(clientEmail));
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderResponse> getOrderById(@PathVariable String id) {
        return ResponseEntity.ok(orderService.getOrderById(id));
    }
}
