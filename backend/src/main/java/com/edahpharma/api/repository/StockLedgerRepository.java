package com.edahpharma.api.repository;

import com.edahpharma.api.model.StockLedgerEntry;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
@RequiredArgsConstructor
public class StockLedgerRepository {

    private final JdbcTemplate jdbcTemplate;
    private String tableName = "stock_ledger";
    private boolean hasPriceColumn;

    @PostConstruct
    public void ensureTable() {
        String discoverSql = """
                SELECT c.TABLE_NAME
                FROM INFORMATION_SCHEMA.COLUMNS c
                WHERE c.TABLE_SCHEMA = DATABASE()
                  AND c.COLUMN_NAME IN (
                    'ledger_id',
                    'product_id',
                    'branch_id',
                    'operation_type',
                    'quantity_changed',
                    'stock_before',
                    'stock_after',
                    'created_by'
                  )
                GROUP BY c.TABLE_NAME
                HAVING COUNT(DISTINCT c.COLUMN_NAME) = 8
                ORDER BY CASE WHEN c.TABLE_NAME = 'stock_ledger' THEN 0 ELSE 1 END, c.TABLE_NAME
                LIMIT 1
                """;

        List<String> discovered = jdbcTemplate.query(discoverSql, (rs, rowNum) -> rs.getString("TABLE_NAME"));
        if (!discovered.isEmpty()) {
            tableName = discovered.get(0);
            hasPriceColumn = hasColumn(tableName, "price");
            if (!hasPriceColumn) {
                jdbcTemplate.execute("ALTER TABLE " + tableName + " ADD COLUMN price DECIMAL(10,2) DEFAULT 0.00");
                hasPriceColumn = true;
            }
            return;
        }

        jdbcTemplate.execute("""
                CREATE TABLE stock_ledger (
                    ledger_id VARCHAR(36) NOT NULL,
                    product_id VARCHAR(36) NOT NULL,
                    product_variant_id VARCHAR(36) NULL,
                    branch_id VARCHAR(36) NOT NULL,
                    operation_type ENUM('ADD','SUBTRACT','SALE','PURCHASE','RETURN','TRANSFER_IN','TRANSFER_OUT','ADJUSTMENT','DAMAGED','EXPIRED') NOT NULL,
                    quantity_changed DECIMAL(10,2) NOT NULL,
                    stock_before DECIMAL(10,2) NOT NULL,
                    stock_after DECIMAL(10,2) NOT NULL,
                    price DECIMAL(10,2) DEFAULT 0.00,
                    remarks TEXT NULL,
                    created_by VARCHAR(36) NOT NULL,
                    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
                    PRIMARY KEY (ledger_id)
                )
                """);
        tableName = "stock_ledger";
        hasPriceColumn = true;
    }

    private boolean hasColumn(String targetTable, String columnName) {
        Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?",
                Integer.class,
                targetTable,
                columnName
        );
        return count != null && count > 0;
    }

    public void save(StockLedgerEntry entry) {
        if (entry == null) {
            return;
        }
        if (entry.getLedgerId() == null || entry.getLedgerId().isBlank()) {
            entry.setLedgerId(UUID.randomUUID().toString());
        }

        if (hasPriceColumn) {
            String sql = "INSERT INTO " + tableName + " (" +
                "ledger_id, product_id, product_variant_id, branch_id, operation_type, quantity_changed, stock_before, stock_after, price, remarks, created_by" +
                ") VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

            jdbcTemplate.update(
                sql,
                entry.getLedgerId(),
                entry.getProductId(),
                entry.getProductVariantId(),
                entry.getBranchId(),
                entry.getOperationType(),
                entry.getQuantityChanged(),
                entry.getStockBefore(),
                entry.getStockAfter(),
                entry.getPrice(),
                entry.getRemarks(),
                entry.getCreatedBy()
            );
            return;
        }

        String sql = "INSERT INTO " + tableName + " (" +
            "ledger_id, product_id, product_variant_id, branch_id, operation_type, quantity_changed, stock_before, stock_after, remarks, created_by" +
            ") VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        jdbcTemplate.update(
            sql,
            entry.getLedgerId(),
            entry.getProductId(),
            entry.getProductVariantId(),
            entry.getBranchId(),
            entry.getOperationType(),
            entry.getQuantityChanged(),
            entry.getStockBefore(),
            entry.getStockAfter(),
            entry.getRemarks(),
            entry.getCreatedBy()
        );
    }
}
