package com.edahpharma.api.repository;

import com.edahpharma.api.model.PharmacyStockPrice;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class PharmacyStockPriceRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<PharmacyStockPrice> rowMapper = (rs, rowNum) -> PharmacyStockPrice.builder()
            .pharmacyId(rs.getString("pharmacy_id"))
            .itemId(rs.getString("item_id"))
            .itemType(rs.getString("item_type"))
            .stocks(rs.getInt("stocks"))
            .price(rs.getBigDecimal("price"))
            .createdBy(rs.getString("created_by"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    public List<PharmacyStockPrice> findByPharmacyId(String pharmacyId) {
        String sql = "SELECT * FROM pharmacies_stock_price WHERE pharmacy_id = ?";
        return jdbcTemplate.query(sql, rowMapper, pharmacyId);
    }

    public List<PharmacyStockPrice> findByItemId(String itemId, String itemType) {
        String sql = "SELECT * FROM pharmacies_stock_price WHERE item_id = ? AND item_type = ?";
        return jdbcTemplate.query(sql, rowMapper, itemId, itemType);
    }

    public Optional<PharmacyStockPrice> findByPharmacyAndItem(String pharmacyId, String itemId, String itemType) {
        String sql = "SELECT * FROM pharmacies_stock_price WHERE pharmacy_id = ? AND item_id = ? AND item_type = ?";
        List<PharmacyStockPrice> list = jdbcTemplate.query(sql, rowMapper, pharmacyId, itemId, itemType);
        return list.stream().findFirst();
    }

    public void save(PharmacyStockPrice stock) {
        String checkSql = "SELECT COUNT(*) FROM pharmacies_stock_price WHERE pharmacy_id = ? AND item_id = ? AND item_type = ?";
        Integer count = jdbcTemplate.queryForObject(checkSql, Integer.class, 
            stock.getPharmacyId(), stock.getItemId(), stock.getItemType());

        if (count != null && count > 0) {
            String sql = "UPDATE pharmacies_stock_price SET stocks = ?, price = ?, updated_at = CURRENT_TIMESTAMP WHERE pharmacy_id = ? AND item_id = ? AND item_type = ?";
            jdbcTemplate.update(sql, stock.getStocks(), stock.getPrice(), 
                stock.getPharmacyId(), stock.getItemId(), stock.getItemType());
        } else {
            String sql = "INSERT INTO pharmacies_stock_price (pharmacy_id, item_id, item_type, stocks, price, created_by) VALUES (?, ?, ?, ?, ?, ?)";
            jdbcTemplate.update(sql, stock.getPharmacyId(), stock.getItemId(), stock.getItemType(), 
                stock.getStocks(), stock.getPrice(), stock.getCreatedBy());
        }
    }

    public int countUsage(String itemId, String itemType) {
        String sql = "SELECT COUNT(*) FROM pharmacies_stock_price WHERE item_id = ? AND item_type = ?";
        Integer count = jdbcTemplate.queryForObject(sql, Integer.class, itemId, itemType);
        return count != null ? count : 0;
    }
}
