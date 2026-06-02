package com.edahpharma.api.repository;

import com.edahpharma.api.model.ChainProductDetail;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class ChainProductDetailsRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<ChainProductDetail> rowMapper = (rs, rowNum) -> ChainProductDetail.builder()
            .chainId(rs.getString("chain_id"))
            .productId(rs.getString("product_id"))
            .availableStocks(rs.getInt("available_stocks"))
            .minStocks(rs.getInt("min_stocks"))
            .price(rs.getBigDecimal("price"))
            .status(rs.getString("status"))
            .createdBy(rs.getString("created_by"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    public Optional<ChainProductDetail> findByChainIdAndProductId(String chainId, String productId) {
        String sql = "SELECT * FROM chain_product_details WHERE chain_id = ? AND product_id = ?";
        List<ChainProductDetail> rows = jdbcTemplate.query(sql, rowMapper, chainId, productId);
        return rows.stream().findFirst();
    }

    public void save(ChainProductDetail detail) {
        if (detail == null || detail.getChainId() == null || detail.getChainId().isBlank()
                || detail.getProductId() == null || detail.getProductId().isBlank()) {
            return;
        }

        String countSql = "SELECT COUNT(*) FROM chain_product_details WHERE chain_id = ? AND product_id = ?";
        Integer count = jdbcTemplate.queryForObject(countSql, Integer.class, detail.getChainId(), detail.getProductId());

        if (count != null && count > 0) {
            String updateSql = "UPDATE chain_product_details SET available_stocks = ?, min_stocks = ?, price = ?, status = ?, updated_at = CURRENT_TIMESTAMP, created_by = ? WHERE chain_id = ? AND product_id = ?";
            jdbcTemplate.update(updateSql,
                    detail.getAvailableStocks(),
                    detail.getMinStocks(),
                    detail.getPrice(),
                    detail.getStatus(),
                    detail.getCreatedBy(),
                    detail.getChainId(),
                    detail.getProductId());
        } else {
            String insertSql = "INSERT INTO chain_product_details (chain_id, product_id, available_stocks, min_stocks, price, status, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)";
            jdbcTemplate.update(insertSql,
                    detail.getChainId(),
                    detail.getProductId(),
                    detail.getAvailableStocks(),
                    detail.getMinStocks(),
                    detail.getPrice(),
                    detail.getStatus(),
                    detail.getCreatedBy());
        }
    }

    public void deleteByChainIdAndProductId(String chainId, String productId) {
        if (chainId == null || chainId.isBlank() || productId == null || productId.isBlank()) {
            return;
        }
        jdbcTemplate.update("DELETE FROM chain_product_details WHERE chain_id = ? AND product_id = ?", chainId, productId);
    }

    public void deleteByProductId(String productId) {
        if (productId == null || productId.isBlank()) {
            return;
        }
        jdbcTemplate.update("DELETE FROM chain_product_details WHERE product_id = ?", productId);
    }
}
