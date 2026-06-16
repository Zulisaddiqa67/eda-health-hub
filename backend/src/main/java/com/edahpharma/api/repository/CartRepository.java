package com.edahpharma.api.repository;

import com.edahpharma.api.entity.CartItem;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class CartRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<CartItem> rowMapper = (rs, rowNum) -> CartItem.builder()
            .userId(rs.getString("user_id"))
            .productId(rs.getString("product_id"))
            .pharmacyId(rs.getString("pharmacy_id"))
            .price(rs.getBigDecimal("price"))
            .quantity(rs.getInt("quantity"))
            .productName(rs.getString("product_name"))
            .packSize(rs.getString("pack_size"))
            .isPrescriptionRequired(rs.getBoolean("is_prescription_required"))
            .imageUrl(rs.getString("image_url"))
            .brandName(rs.getString("brand_name"))
            .branchName(rs.getString("branch_name"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    public List<CartItem> findByUserId(String userId) {
        String sql = """
            SELECT c.user_id, c.product_id, c.pharmacy_id, c.price, c.quantity,
                   p.product_name, p.pack_size, p.is_prescription_required, p.image_url, p.brand_name,
                   b.branch_name, c.created_at, c.updated_at
            FROM carts c
            JOIN products p ON c.product_id = p.product_id
            JOIN branches b ON c.pharmacy_id = b.branch_id
            WHERE c.user_id = ?
        """;
        return jdbcTemplate.query(sql, rowMapper, userId);
    }

    public Optional<CartItem> findByKey(String userId, String productId, String pharmacyId) {
        String sql = """
            SELECT c.user_id, c.product_id, c.pharmacy_id, c.price, c.quantity,
                   p.product_name, p.pack_size, p.is_prescription_required, p.image_url, p.brand_name,
                   b.branch_name, c.created_at, c.updated_at
            FROM carts c
            JOIN products p ON c.product_id = p.product_id
            JOIN branches b ON c.pharmacy_id = b.branch_id
            WHERE c.user_id = ? AND c.product_id = ? AND c.pharmacy_id = ?
        """;
        List<CartItem> items = jdbcTemplate.query(sql, rowMapper, userId, productId, pharmacyId);
        return items.stream().findFirst();
    }

    public void upsertIncrement(CartItem cartItem) {
        String sql = """
            INSERT INTO carts (user_id, product_id, pharmacy_id, price, quantity)
            VALUES (?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity), price = VALUES(price)
        """;
        jdbcTemplate.update(sql,
                cartItem.getUserId(),
                cartItem.getProductId(),
                cartItem.getPharmacyId(),
                cartItem.getPrice(),
                cartItem.getQuantity()
        );
    }

    public void updateQuantity(String userId, String productId, String pharmacyId, int quantity) {
        String sql = "UPDATE carts SET quantity = ? WHERE user_id = ? AND product_id = ? AND pharmacy_id = ?";
        jdbcTemplate.update(sql, quantity, userId, productId, pharmacyId);
    }

    public void deleteByKey(String userId, String productId, String pharmacyId) {
        String sql = "DELETE FROM carts WHERE user_id = ? AND product_id = ? AND pharmacy_id = ?";
        jdbcTemplate.update(sql, userId, productId, pharmacyId);
    }

    public void clearCart(String userId) {
        String sql = "DELETE FROM carts WHERE user_id = ?";
        jdbcTemplate.update(sql, userId);
    }
}
