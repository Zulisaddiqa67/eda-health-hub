package com.edahpharma.api.repository;

import com.edahpharma.api.model.BranchStockPrice;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class BranchStockPriceRepository {

    private final JdbcTemplate jdbcTemplate;

    private boolean hasItemIdColumn;
    private boolean hasItemTypeColumn;
    private boolean hasMedicineIdColumn;
    private boolean hasStatusColumn;
    private String minStockColumnName;

    private final RowMapper<BranchStockPrice> rowMapper = (rs, rowNum) -> BranchStockPrice.builder()
            .branchId(rs.getString("branch_id"))
            .itemId(rs.getString(hasItemIdColumn ? "item_id" : "medicine_id"))
            .itemType(hasItemTypeColumn ? rs.getString("item_type") : "MEDICINE")
            .status(hasStatusColumn ? rs.getString("status") : null)
            .stocks(rs.getInt("stocks"))
            .price(rs.getBigDecimal("price"))
            .minStock(minStockColumnName == null || rs.getObject(minStockColumnName) == null ? null : rs.getInt(minStockColumnName))
            .createdBy(rs.getString("created_by"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    @PostConstruct
    public void ensureCompatibleSchema() {
        hasItemIdColumn = hasColumn("item_id");
        hasItemTypeColumn = hasColumn("item_type");
        hasMedicineIdColumn = hasColumn("medicine_id");
        hasStatusColumn = hasColumn("status");
        if (hasColumn("min_stock")) {
            minStockColumnName = "min_stock";
        } else if (hasColumn("min_stocks")) {
            minStockColumnName = "min_stocks";
        }

        // Legacy schema uses medicine_id only. Add new columns and backfill for product support.
        if (!hasItemIdColumn) {
            jdbcTemplate.execute("ALTER TABLE branches_stock_price ADD COLUMN item_id VARCHAR(36) NULL");
            hasItemIdColumn = true;
            if (hasMedicineIdColumn) {
                jdbcTemplate.execute("UPDATE branches_stock_price SET item_id = medicine_id WHERE item_id IS NULL");
            }
        }

        if (!hasItemTypeColumn) {
            jdbcTemplate.execute("ALTER TABLE branches_stock_price ADD COLUMN item_type VARCHAR(20) NULL DEFAULT 'MEDICINE'");
            hasItemTypeColumn = true;
            jdbcTemplate.execute("UPDATE branches_stock_price SET item_type = 'MEDICINE' WHERE item_type IS NULL OR item_type = ''");
        }

        if (minStockColumnName == null) {
            jdbcTemplate.execute("ALTER TABLE branches_stock_price ADD COLUMN min_stock INT DEFAULT 0");
            minStockColumnName = "min_stock";
        }

        if (!hasStatusColumn) {
            jdbcTemplate.execute("ALTER TABLE branches_stock_price ADD COLUMN status VARCHAR(20) NULL DEFAULT 'ACTIVE'");
            hasStatusColumn = true;
            jdbcTemplate.execute("UPDATE branches_stock_price SET status = 'ACTIVE' WHERE status IS NULL OR status = ''");
        }
    }

    private boolean hasColumn(String columnName) {
        Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'branches_stock_price' AND COLUMN_NAME = ?",
                Integer.class,
                columnName
        );
        return count != null && count > 0;
    }

    public List<BranchStockPrice> findByBranchId(String branchId) {
        String sql = "SELECT * FROM branches_stock_price WHERE branch_id = ?";
        return jdbcTemplate.query(sql, rowMapper, branchId);
    }

    public List<BranchStockPrice> findByItemId(String itemId, String itemType) {
        if (hasItemTypeColumn) {
            String sql = "SELECT * FROM branches_stock_price WHERE item_id = ? AND item_type = ?";
            return jdbcTemplate.query(sql, rowMapper, itemId, itemType);
        }
        String sql = "SELECT * FROM branches_stock_price WHERE medicine_id = ?";
        return jdbcTemplate.query(sql, rowMapper, itemId);
    }

    public List<BranchStockPrice> findByItemIdAndItemType(String itemId, String itemType) {
        return findByItemId(itemId, itemType);
    }

    public List<BranchStockPrice> findByBranchIdsAndItemType(List<String> branchIds, String itemType) {
        if (branchIds == null || branchIds.isEmpty()) {
            return List.of();
        }
        String placeholders = String.join(",", Collections.nCopies(branchIds.size(), "?"));
        String sql = "SELECT * FROM branches_stock_price WHERE branch_id IN (" + placeholders + ")" +
                " AND item_type = ? AND status = 'ACTIVE'";
        Object[] params = new Object[branchIds.size() + 1];
        int index = 0;
        for (String branchId : branchIds) {
            params[index++] = branchId;
        }
        params[index] = itemType;
        return jdbcTemplate.query(sql, rowMapper, params);
    }

    public void deleteByItemIdAndType(String itemId, String itemType) {
        if (hasItemTypeColumn) {
            String sql = "DELETE FROM branches_stock_price WHERE item_id = ? AND item_type = ?";
            jdbcTemplate.update(sql, itemId, itemType);
        } else {
            String sql = "DELETE FROM branches_stock_price WHERE medicine_id = ?";
            jdbcTemplate.update(sql, itemId);
        }
    }

    public void deleteByBranchAndItem(String branchId, String itemId, String itemType) {
        if (hasItemTypeColumn) {
            String sql = "DELETE FROM branches_stock_price WHERE branch_id = ? AND item_id = ? AND item_type = ?";
            jdbcTemplate.update(sql, branchId, itemId, itemType);
            return;
        }
        String sql = "DELETE FROM branches_stock_price WHERE branch_id = ? AND medicine_id = ?";
        jdbcTemplate.update(sql, branchId, itemId);
    }

    public Optional<BranchStockPrice> findByBranchAndItem(String branchId, String itemId, String itemType) {
        List<BranchStockPrice> list;
        if (hasItemTypeColumn) {
            String sql = "SELECT * FROM branches_stock_price WHERE branch_id = ? AND item_id = ? AND item_type = ?";
            list = jdbcTemplate.query(sql, rowMapper, branchId, itemId, itemType);
        } else {
            String sql = "SELECT * FROM branches_stock_price WHERE branch_id = ? AND medicine_id = ?";
            list = jdbcTemplate.query(sql, rowMapper, branchId, itemId);
        }
        return list.stream().findFirst();
    }

    public void save(BranchStockPrice stock) {
        if (hasItemTypeColumn) {
            String checkSql = "SELECT COUNT(*) FROM branches_stock_price WHERE branch_id = ? AND item_id = ? AND item_type = ?";
            Integer count = jdbcTemplate.queryForObject(checkSql, Integer.class,
                stock.getBranchId(), stock.getItemId(), stock.getItemType());

            if (count != null && count > 0) {
                if (hasStatusColumn && stock.getStatus() != null && !stock.getStatus().isBlank()) {
                    String sql = "UPDATE branches_stock_price SET stocks = ?, price = ?, " + minStockColumnName + " = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE branch_id = ? AND item_id = ? AND item_type = ?";
                    jdbcTemplate.update(sql, stock.getStocks(), stock.getPrice(), stock.getMinStock() != null ? stock.getMinStock() : 0,
                            stock.getStatus(), stock.getBranchId(), stock.getItemId(), stock.getItemType());
                } else {
                    String sql = "UPDATE branches_stock_price SET stocks = ?, price = ?, " + minStockColumnName + " = ?, updated_at = CURRENT_TIMESTAMP WHERE branch_id = ? AND item_id = ? AND item_type = ?";
                    jdbcTemplate.update(sql, stock.getStocks(), stock.getPrice(), stock.getMinStock() != null ? stock.getMinStock() : 0,
                            stock.getBranchId(), stock.getItemId(), stock.getItemType());
                }
            } else {
                if (hasStatusColumn && stock.getStatus() != null && !stock.getStatus().isBlank()) {
                    String sql = "INSERT INTO branches_stock_price (branch_id, item_id, item_type, stocks, price, " + minStockColumnName + ", status, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
                    jdbcTemplate.update(sql, stock.getBranchId(), stock.getItemId(), stock.getItemType(),
                            stock.getStocks(), stock.getPrice(), stock.getMinStock() != null ? stock.getMinStock() : 0, stock.getStatus(), stock.getCreatedBy());
                } else {
                    String sql = "INSERT INTO branches_stock_price (branch_id, item_id, item_type, stocks, price, " + minStockColumnName + ", created_by) VALUES (?, ?, ?, ?, ?, ?, ?)";
                    jdbcTemplate.update(sql, stock.getBranchId(), stock.getItemId(), stock.getItemType(),
                            stock.getStocks(), stock.getPrice(), stock.getMinStock() != null ? stock.getMinStock() : 0, stock.getCreatedBy());
                }
            }
            return;
        }

        // Legacy fallback path
        String checkSql = "SELECT COUNT(*) FROM branches_stock_price WHERE branch_id = ? AND medicine_id = ?";
        Integer count = jdbcTemplate.queryForObject(checkSql, Integer.class,
                stock.getBranchId(), stock.getItemId());

        if (count != null && count > 0) {
            if (hasStatusColumn && stock.getStatus() != null && !stock.getStatus().isBlank()) {
                String sql = "UPDATE branches_stock_price SET stocks = ?, price = ?, " + minStockColumnName + " = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE branch_id = ? AND medicine_id = ?";
                jdbcTemplate.update(sql, stock.getStocks(), stock.getPrice(), stock.getMinStock() != null ? stock.getMinStock() : 0, stock.getStatus(), stock.getBranchId(), stock.getItemId());
            } else {
                String sql = "UPDATE branches_stock_price SET stocks = ?, price = ?, " + minStockColumnName + " = ?, updated_at = CURRENT_TIMESTAMP WHERE branch_id = ? AND medicine_id = ?";
                jdbcTemplate.update(sql, stock.getStocks(), stock.getPrice(), stock.getMinStock() != null ? stock.getMinStock() : 0, stock.getBranchId(), stock.getItemId());
            }
        } else {
            if (hasStatusColumn && stock.getStatus() != null && !stock.getStatus().isBlank()) {
                String sql = "INSERT INTO branches_stock_price (branch_id, medicine_id, stocks, price, " + minStockColumnName + ", status, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)";
                jdbcTemplate.update(sql, stock.getBranchId(), stock.getItemId(), stock.getStocks(), stock.getPrice(), stock.getMinStock() != null ? stock.getMinStock() : 0, stock.getStatus(), stock.getCreatedBy());
            } else {
                String sql = "INSERT INTO branches_stock_price (branch_id, medicine_id, stocks, price, " + minStockColumnName + ", created_by) VALUES (?, ?, ?, ?, ?, ?)";
                jdbcTemplate.update(sql, stock.getBranchId(), stock.getItemId(), stock.getStocks(), stock.getPrice(), stock.getMinStock() != null ? stock.getMinStock() : 0, stock.getCreatedBy());
            }
        }
    }

    public void updateStatusByItemIdAndType(String itemId, String itemType, String status) {
        if (!hasStatusColumn || itemId == null || itemId.isBlank() || status == null || status.isBlank()) {
            return;
        }

        if (hasItemTypeColumn) {
            String sql = "UPDATE branches_stock_price SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE item_id = ? AND item_type = ?";
            jdbcTemplate.update(sql, status, itemId, itemType);
            return;
        }

        String sql = "UPDATE branches_stock_price SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE medicine_id = ?";
        jdbcTemplate.update(sql, status, itemId);
    }

    public int countUsage(String itemId, String itemType) {
        Integer count;
        if (hasItemTypeColumn) {
            String sql = "SELECT COUNT(*) FROM branches_stock_price WHERE item_id = ? AND item_type = ?";
            count = jdbcTemplate.queryForObject(sql, Integer.class, itemId, itemType);
        } else {
            String sql = "SELECT COUNT(*) FROM branches_stock_price WHERE medicine_id = ?";
            count = jdbcTemplate.queryForObject(sql, Integer.class, itemId);
        }
        return count != null ? count : 0;
    }
}
