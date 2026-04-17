package com.edahpharma.api.repository;

import com.edahpharma.api.entity.enums.*;
import com.edahpharma.api.model.Order;
import com.edahpharma.api.model.OrderItem;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
@RequiredArgsConstructor
public class OrderRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<Order> orderRowMapper = (rs, rowNum) -> Order.builder()
            .id(rs.getString("order_id"))
            .userId(rs.getString("user_id"))
            .pharmacyId(rs.getString("pharmacy_id"))
            .pickupDeliveryAddressId(rs.getString("pickup_delivery_address_id"))
            .destinationDeliveryAddressId(rs.getString("destination_delivery_address_id"))
            .deliveryRiderId(rs.getString("delivery_rider_id"))
            .orderType(rs.getString("order_type") != null ? OrderType.valueOf(rs.getString("order_type").toUpperCase()) : null)
            .price(rs.getBigDecimal("price"))
            .tax(rs.getBigDecimal("tax"))
            .deliveryFee(rs.getBigDecimal("delivery_fee"))
            .platformFee(rs.getBigDecimal("platform_fee"))
            .discount(rs.getBigDecimal("discount"))
            .totalOrderAmount(rs.getBigDecimal("total_order_amount"))
            .orderStatus(rs.getString("order_status") != null ? OrderStatus.valueOf(rs.getString("order_status").toUpperCase()) : null)
            .paymentStatus(rs.getString("payment_status") != null ? PaymentStatus.valueOf(rs.getString("payment_status").toUpperCase()) : null)
            .paymentMethod(rs.getString("payment_method") != null ? PaymentMethod.valueOf(rs.getString("payment_method").toUpperCase()) : null)
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    private final RowMapper<OrderItem> orderItemRowMapper = (rs, rowNum) -> OrderItem.builder()
            .orderItemId(rs.getString("order_item_id"))
            .orderId(rs.getString("order_id"))
            .orderItemType(rs.getString("order_item_type"))
            .itemId(rs.getString("item_id"))
            .quantity(rs.getInt("quantity"))
            .tax(rs.getBigDecimal("tax"))
            .unitPrice(rs.getBigDecimal("unit_price"))
            .totalPrice(rs.getBigDecimal("total_price"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .build();

    public Order save(Order order) {
        if (order.getId() == null) {
            order.setId(UUID.randomUUID().toString());
            String sql = "INSERT INTO orders (order_id, user_id, pharmacy_id, pickup_delivery_address_id, destination_delivery_address_id, " +
                         "delivery_rider_id, order_type, price, tax, delivery_fee, platform_fee, discount, total_order_amount, " +
                         "order_status, payment_status, payment_method) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
            
            jdbcTemplate.update(sql, 
                order.getId(),
                order.getUserId(),
                order.getPharmacyId(),
                order.getPickupDeliveryAddressId(),
                order.getDestinationDeliveryAddressId(),
                order.getDeliveryRiderId(),
                order.getOrderType() != null ? order.getOrderType().name().toLowerCase() : null,
                order.getPrice(),
                order.getTax(),
                order.getDeliveryFee(),
                order.getPlatformFee(),
                order.getDiscount(),
                order.getTotalOrderAmount(),
                order.getOrderStatus() != null ? order.getOrderStatus().name().toLowerCase() : "pending",
                order.getPaymentStatus() != null ? order.getPaymentStatus().name().toLowerCase() : "pending",
                order.getPaymentMethod() != null ? order.getPaymentMethod().name().toLowerCase() : null
            );
        } else {
            String sql = "UPDATE orders SET order_status = ?, payment_status = ?, payment_method = ?, delivery_rider_id = ?, updated_at = CURRENT_TIMESTAMP WHERE order_id = ?";
            jdbcTemplate.update(sql,
                order.getOrderStatus() != null ? order.getOrderStatus().name().toLowerCase() : null,
                order.getPaymentStatus() != null ? order.getPaymentStatus().name().toLowerCase() : null,
                order.getPaymentMethod() != null ? order.getPaymentMethod().name().toLowerCase() : null,
                order.getDeliveryRiderId(),
                order.getId()
            );
        }
        
        // Save order items if present
        if (order.getItems() != null && !order.getItems().isEmpty()) {
            for (OrderItem item : order.getItems()) {
                if (item.getOrderItemId() == null) {
                    item.setOrderItemId(UUID.randomUUID().toString());
                    item.setOrderId(order.getId());
                    String itemSql = "INSERT INTO order_items (order_item_id, order_id, order_item_type, item_id, quantity, tax, unit_price, total_price) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
                    jdbcTemplate.update(itemSql, 
                        item.getOrderItemId(),
                        item.getOrderId(),
                        item.getOrderItemType(),
                        item.getItemId(),
                        item.getQuantity(),
                        item.getTax(),
                        item.getUnitPrice(),
                        item.getTotalPrice()
                    );
                }
            }
        }
        
        return order;
    }

    public Optional<Order> findById(String id) {
        String sql = "SELECT * FROM orders WHERE order_id = ?";
        List<Order> list = jdbcTemplate.query(sql, orderRowMapper, id);
        Optional<Order> orderOpt = list.stream().findFirst();
        
        orderOpt.ifPresent(this::loadOrderItems);
        
        return orderOpt;
    }

    public List<Order> findByClientId(String userId) {
        String sql = "SELECT * FROM orders WHERE user_id = ?";
        List<Order> orders = jdbcTemplate.query(sql, orderRowMapper, userId);
        orders.forEach(this::loadOrderItems);
        return orders;
    }

    private void loadOrderItems(Order order) {
        String itemSql = "SELECT * FROM order_items WHERE order_id = ?";
        List<OrderItem> items = jdbcTemplate.query(itemSql, orderItemRowMapper, order.getId());
        order.setItems(items);
    }
}
