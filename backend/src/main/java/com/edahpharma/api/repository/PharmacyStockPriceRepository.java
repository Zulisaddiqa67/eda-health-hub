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
            .medicineId(rs.getString("medicine_id"))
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

    public List<PharmacyStockPrice> findByMedicineId(String medicineId) {
        String sql = "SELECT * FROM pharmacies_stock_price WHERE medicine_id = ?";
        return jdbcTemplate.query(sql, rowMapper, medicineId);
    }

    public Optional<PharmacyStockPrice> findByPharmacyAndMedicine(String pharmacyId, String medicineId) {
        String sql = "SELECT * FROM pharmacies_stock_price WHERE pharmacy_id = ? AND medicine_id = ?";
        List<PharmacyStockPrice> list = jdbcTemplate.query(sql, rowMapper, pharmacyId, medicineId);
        return list.stream().findFirst();
    }

    public void save(PharmacyStockPrice stock) {
        String checkSql = "SELECT COUNT(*) FROM pharmacies_stock_price WHERE pharmacy_id = ? AND medicine_id = ?";
        Integer count = jdbcTemplate.queryForObject(checkSql, Integer.class, stock.getPharmacyId(), stock.getMedicineId());

        if (count != null && count > 0) {
            String sql = "UPDATE pharmacies_stock_price SET stocks = ?, price = ?, updated_at = CURRENT_TIMESTAMP WHERE pharmacy_id = ? AND medicine_id = ?";
            jdbcTemplate.update(sql, stock.getStocks(), stock.getPrice(), stock.getPharmacyId(), stock.getMedicineId());
        } else {
            String sql = "INSERT INTO pharmacies_stock_price (pharmacy_id, medicine_id, stocks, price, created_by) VALUES (?, ?, ?, ?, ?)";
            jdbcTemplate.update(sql, stock.getPharmacyId(), stock.getMedicineId(), stock.getStocks(), stock.getPrice(), stock.getCreatedBy());
        }
    }

    public int countUsage(String medicineId) {
        String sql = "SELECT COUNT(*) FROM pharmacies_stock_price WHERE medicine_id = ?";
        Integer count = jdbcTemplate.queryForObject(sql, Integer.class, medicineId);
        return count != null ? count : 0;
    }
}
