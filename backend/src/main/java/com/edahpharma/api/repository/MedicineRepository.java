package com.edahpharma.api.repository;

import com.edahpharma.api.model.Medicine;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class MedicineRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<Medicine> rowMapper = (rs, rowNum) -> Medicine.builder()
            .id(rs.getString("id"))
            .name(rs.getString("name"))
            .genericName(rs.getString("generic_name"))
            .brandName(rs.getString("brand_name"))
            .activeSalt(rs.getString("active_salt"))
            .saltStrength(rs.getString("salt_strength"))
            .saltForm(rs.getString("salt_form"))
            .combinationSalts(rs.getString("combination_salts"))
            .dosageForm(rs.getString("dosage_form"))
            .packSize(rs.getString("pack_size"))
            .barcode(rs.getString("barcode"))
            .sku(rs.getString("sku"))
            .categoryId(rs.getString("category_id"))
            .manufacturerId(rs.getString("manufacturer_id"))
            .prescriptionRequired(rs.getBoolean("prescription_required"))
            .storageCondition(rs.getString("storage_condition"))
            .sideEffects(rs.getString("side_effects"))
            .usageInstructions(rs.getString("usage_instructions"))
            .indications(rs.getString("indications"))
            .contraindications(rs.getString("contraindications"))
            .avoidDrugUsage(rs.getString("avoid_drug_usage"))
            .price(rs.getBigDecimal("price"))
            .stockQuantity(rs.getInt("stock_quantity"))
            .batchNumber(rs.getString("batch_number"))
            .expiryDate(rs.getDate("expiry_date") != null ? rs.getDate("expiry_date").toLocalDate() : null)
            .imageUrl(rs.getString("image_url"))
            .status(rs.getBoolean("status"))
            .createdBy(rs.getString("created_by"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    public List<Medicine> findAll() {
        return jdbcTemplate.query("SELECT * FROM medicines", rowMapper);
    }

    public Optional<Medicine> findById(String id) {
        String sql = "SELECT * FROM medicines WHERE id = ?";
        List<Medicine> list = jdbcTemplate.query(sql, rowMapper, id);
        return list.stream().findFirst();
    }

    private String toNullIfEmpty(String str) {
        return (str == null || str.trim().isEmpty()) ? null : str;
    }

    public Medicine save(Medicine medicine) {
        String catId = toNullIfEmpty(medicine.getCategoryId());
        String manufId = toNullIfEmpty(medicine.getManufacturerId());

        if (medicine.getId() == null) {
            String uuid = java.util.UUID.randomUUID().toString();
            medicine.setId(uuid);
            String sql = "INSERT INTO medicines (id, name, generic_name, brand_name, active_salt, salt_strength, salt_form, combination_salts, dosage_form, pack_size, barcode, sku, category_id, manufacturer_id, prescription_required, storage_condition, side_effects, usage_instructions, indications, contraindications, avoid_drug_usage, price, stock_quantity, batch_number, expiry_date, image_url, status, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
            
            jdbcTemplate.update(sql, 
                medicine.getId(), medicine.getName(), medicine.getGenericName(), medicine.getBrandName(), medicine.getActiveSalt(), medicine.getSaltStrength(), medicine.getSaltForm(), medicine.getCombinationSalts(), medicine.getDosageForm(), medicine.getPackSize(), medicine.getBarcode(), medicine.getSku(), catId, manufId, medicine.getPrescriptionRequired(), medicine.getStorageCondition(), medicine.getSideEffects(), medicine.getUsageInstructions(), medicine.getIndications(), medicine.getContraindications(), medicine.getAvoidDrugUsage(), medicine.getPrice(), medicine.getStockQuantity(), medicine.getBatchNumber(), medicine.getExpiryDate(), medicine.getImageUrl(), medicine.getStatus(), medicine.getCreatedBy());
        } else {
            String sql = "UPDATE medicines SET name = ?, generic_name = ?, brand_name = ?, active_salt = ?, salt_strength = ?, salt_form = ?, combination_salts = ?, dosage_form = ?, pack_size = ?, barcode = ?, sku = ?, category_id = ?, manufacturer_id = ?, prescription_required = ?, storage_condition = ?, side_effects = ?, usage_instructions = ?, indications = ?, contraindications = ?, avoid_drug_usage = ?, price = ?, stock_quantity = ?, batch_number = ?, expiry_date = ?, image_url = ?, status = ?, created_by = ? WHERE id = ?";
            jdbcTemplate.update(sql, 
                medicine.getName(), medicine.getGenericName(), medicine.getBrandName(), medicine.getActiveSalt(), medicine.getSaltStrength(), medicine.getSaltForm(), medicine.getCombinationSalts(), medicine.getDosageForm(), medicine.getPackSize(), medicine.getBarcode(), medicine.getSku(), catId, manufId, medicine.getPrescriptionRequired(), medicine.getStorageCondition(), medicine.getSideEffects(), medicine.getUsageInstructions(), medicine.getIndications(), medicine.getContraindications(), medicine.getAvoidDrugUsage(), medicine.getPrice(), medicine.getStockQuantity(), medicine.getBatchNumber(), medicine.getExpiryDate(), medicine.getImageUrl(), medicine.getStatus(), medicine.getCreatedBy(), medicine.getId());
        }
        return medicine;
    }

    public void deleteById(String id) {
        jdbcTemplate.update("DELETE FROM medicines WHERE id = ?", id);
    }
}
