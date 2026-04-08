package com.edahpharma.api.repository;

import com.edahpharma.api.model.Medicine;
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
public class MedicineRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<Medicine> rowMapper = (rs, rowNum) -> Medicine.builder()
            .id(rs.getLong("id"))
            .name(rs.getString("name"))
            .price(rs.getBigDecimal("price"))
            .stockQuantity(rs.getInt("stock_quantity"))
            .isPrescriptionRequired(rs.getBoolean("is_prescription_required"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    public List<Medicine> findAll() {
        return jdbcTemplate.query("SELECT * FROM medicines", rowMapper);
    }

    public Optional<Medicine> findById(Long id) {
        String sql = "SELECT * FROM medicines WHERE id = ?";
        List<Medicine> list = jdbcTemplate.query(sql, rowMapper, id);
        return list.stream().findFirst();
    }

    public Medicine save(Medicine medicine) {
        if (medicine.getId() == null) {
            String sql = "INSERT INTO medicines (name, price, stock_quantity, is_prescription_required) VALUES (?, ?, ?, ?)";
            
            KeyHolder keyHolder = new GeneratedKeyHolder();
            jdbcTemplate.update(connection -> {
                PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
                int ind = 1;
                ps.setString(ind++, medicine.getName());
                ps.setBigDecimal(ind++, medicine.getPrice());
                ps.setInt(ind++, medicine.getStockQuantity());
                ps.setBoolean(ind++, medicine.getIsPrescriptionRequired());
                return ps;
            }, keyHolder);

            Number key = keyHolder.getKey();
            if (key != null) {
                medicine.setId(key.longValue());
            }
        } else {
            String sql = "UPDATE medicines SET name = ?, price = ?, stock_quantity = ?, is_prescription_required = ? WHERE id = ?";
            jdbcTemplate.update(sql, 
                medicine.getName(), 
                medicine.getPrice(), 
                medicine.getStockQuantity(), 
                medicine.getIsPrescriptionRequired(), 
                medicine.getId());
        }
        return medicine;
    }

    public void deleteById(Long id) {
        jdbcTemplate.update("DELETE FROM medicines WHERE id = ?", id);
    }
}
