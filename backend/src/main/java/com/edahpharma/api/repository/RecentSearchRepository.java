package com.edahpharma.api.repository;

import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
@RequiredArgsConstructor
public class RecentSearchRepository {

    private final JdbcTemplate jdbcTemplate;

    public void saveRecentSearch(String userId, String productId) {
        if (userId == null || userId.isBlank() || productId == null || productId.isBlank()) return;
        System.out.println("Saving recent search for userId=" + userId + ", productId=" + productId);
        String sql = "INSERT INTO recent_searches (user_id, product_id, searched_at) VALUES (?, ?, CURRENT_TIMESTAMP)" +
                " ON DUPLICATE KEY UPDATE searched_at = CURRENT_TIMESTAMP";
        jdbcTemplate.update(sql, userId, productId);
    }

    public List<String> findRecentProductIdsByUser(String userId, int limit) {
        if (userId == null || userId.isBlank()) return List.of();
        String sql = "SELECT product_id FROM recent_searches WHERE user_id = ? ORDER BY searched_at DESC LIMIT ?";
        return jdbcTemplate.query(sql, (rs, rowNum) -> rs.getString("product_id"), userId, limit);
    }
}
