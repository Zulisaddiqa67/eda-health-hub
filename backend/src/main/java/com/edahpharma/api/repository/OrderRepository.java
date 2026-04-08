package com.edahpharma.api.repository;

import com.edahpharma.api.entity.enums.OrderStatus;
import com.edahpharma.api.model.Order;
import com.edahpharma.api.model.OrderItem;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class OrderRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<Order> orderRowMapper = (rs, rowNum) -> Order.builder()
            .id(rs.getLong("id"))
            .clientId(rs.getLong("client_id"))
            .pharmacyId(rs.getLong("pharmacy_id"))
            .totalAmount(rs.getBigDecimal("total_amount"))
            .status(OrderStatus.valueOf(rs.getString("status")))
            .otpCode(rs.getString("otp_code"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    private final RowMapper<OrderItem> orderItemRowMapper = (rs, rowNum) -> OrderItem.builder()
            .id(rs.getLong("id"))
            .orderId(rs.getLong("order_id"))
            .medicineId(rs.getLong("medicine_id"))
            .medicineName(rs.getString("medicine_name"))
            .quantity(rs.getInt("quantity"))
            .unitPrice(rs.getBigDecimal("unit_price"))
            .totalPrice(rs.getBigDecimal("total_price"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .build();

    public Order save(Order order) {
        if (order.getId() == null) {
            String sql = "INSERT INTO orders (client_id, pharmacy_id, total_amount, status, otp_code) VALUES (?, ?, ?, ?, ?)";
            
            KeyHolder keyHolder = new GeneratedKeyHolder();
            jdbcTemplate.update(connection -> {
                PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
                int ind = 1;
                ps.setLong(ind++, order.getClientId());
                ps.setLong(ind++, order.getPharmacyId());
                ps.setBigDecimal(ind++, order.getTotalAmount());
                ps.setString(ind++, order.getStatus().name());
                ps.setString(ind++, order.getOtpCode());
                return ps;
            }, keyHolder);

            Number key = keyHolder.getKey();
            if (key != null) {
                order.setId(key.longValue());
            }
        }
        
        if (order.getItems() != null && !order.getItems().isEmpty()) {
            for (OrderItem item : order.getItems()) {
                if (item.getId() == null) {
                    item.setOrderId(order.getId());
                    String itemSql = "INSERT INTO order_items (order_id, medicine_id, quantity, unit_price, total_price) VALUES (?, ?, ?, ?, ?)";
                    
                    KeyHolder keyHolder = new GeneratedKeyHolder();
                    jdbcTemplate.update(connection -> {
                        PreparedStatement ps = connection.prepareStatement(itemSql, Statement.RETURN_GENERATED_KEYS);
                        int ind = 1;
                        ps.setLong(ind++, item.getOrderId());
                        ps.setLong(ind++, item.getMedicineId());
                        ps.setInt(ind++, item.getQuantity());
                        ps.setBigDecimal(ind++, item.getUnitPrice());
                        ps.setBigDecimal(ind++, item.getTotalPrice());
                        return ps;
                    }, keyHolder);
                    
                    Number key = keyHolder.getKey();
                    if (key != null) {
                        item.setId(key.longValue());
                    }
                }
            }
        }
        
        return order;
    }

    public Optional<Order> findById(Long id) {
        String sql = "SELECT * FROM orders WHERE id = ?";
        List<Order> list = jdbcTemplate.query(sql, orderRowMapper, id);
        Optional<Order> orderOpt = list.stream().findFirst();
        
        orderOpt.ifPresent(order -> {
            String itemSql = "SELECT oi.*, m.name as medicine_name FROM order_items oi " +
                             "JOIN medicines m ON oi.medicine_id = m.id WHERE oi.order_id = ?";
            List<OrderItem> items = jdbcTemplate.query(itemSql, orderItemRowMapper, order.getId());
            order.setItems(items);
        });
        
        return orderOpt;
    }

    public List<Order> findByClientId(Long clientId) {
        String sql = "SELECT * FROM orders WHERE client_id = ?";
        List<Order> orders = jdbcTemplate.query(sql, orderRowMapper, clientId);
        for (Order order : orders) {
            String itemSql = "SELECT oi.*, m.name as medicine_name FROM order_items oi " +
                             "JOIN medicines m ON oi.medicine_id = m.id WHERE oi.order_id = ?";
            List<OrderItem> items = jdbcTemplate.query(itemSql, orderItemRowMapper, order.getId());
            order.setItems(items);
        }
        return orders;
    }
}
