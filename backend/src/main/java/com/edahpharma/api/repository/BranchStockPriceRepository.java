package com.edahpharma.api.repository;

import com.edahpharma.api.model.BranchStockPrice;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class BranchStockPriceRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<BranchStockPrice> rowMapper = (rs, rowNum) -> BranchStockPrice.builder()
            .branchId(rs.getString("branch_id"))
            .itemId(rs.getString("item_id"))
            .itemType(rs.getString("item_type"))
            .stocks(rs.getInt("stocks"))
            .price(rs.getBigDecimal("price"))
            .createdBy(rs.getString("created_by"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    public List<BranchStockPrice> findByBranchId(String branchId) {
        String sql = "SELECT * FROM branches_stock_price WHERE branch_id = ?";
        return jdbcTemplate.query(sql, rowMapper, branchId);
    }

    public List<BranchStockPrice> findByItemId(String itemId, String itemType) {
        String sql = "SELECT * FROM branches_stock_price WHERE item_id = ? AND item_type = ?";
        return jdbcTemplate.query(sql, rowMapper, itemId, itemType);
    }

    public Optional<BranchStockPrice> findByBranchAndItem(String branchId, String itemId, String itemType) {
        String sql = "SELECT * FROM branches_stock_price WHERE branch_id = ? AND item_id = ? AND item_type = ?";
        List<BranchStockPrice> list = jdbcTemplate.query(sql, rowMapper, branchId, itemId, itemType);
        return list.stream().findFirst();
    }

    public void save(BranchStockPrice stock) {
        String checkSql = "SELECT COUNT(*) FROM branches_stock_price WHERE branch_id = ? AND item_id = ? AND item_type = ?";
        Integer count = jdbcTemplate.queryForObject(checkSql, Integer.class, 
            stock.getBranchId(), stock.getItemId(), stock.getItemType());

        if (count != null && count > 0) {
            String sql = "UPDATE branches_stock_price SET stocks = ?, price = ?, updated_at = CURRENT_TIMESTAMP WHERE branch_id = ? AND item_id = ? AND item_type = ?";
            jdbcTemplate.update(sql, stock.getStocks(), stock.getPrice(), 
                stock.getBranchId(), stock.getItemId(), stock.getItemType());
        } else {
            String sql = "INSERT INTO branches_stock_price (branch_id, item_id, item_type, stocks, price, created_by) VALUES (?, ?, ?, ?, ?, ?)";
            jdbcTemplate.update(sql, stock.getBranchId(), stock.getItemId(), stock.getItemType(), 
                stock.getStocks(), stock.getPrice(), stock.getCreatedBy());
        }
    }

    public int countUsage(String itemId, String itemType) {
        String sql = "SELECT COUNT(*) FROM branches_stock_price WHERE item_id = ? AND item_type = ?";
        Integer count = jdbcTemplate.queryForObject(sql, Integer.class, itemId, itemType);
        return count != null ? count : 0;
    }
}
