package com.edahpharma.api.repository;

import com.edahpharma.api.model.Pharmacy;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class PharmacyRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<Pharmacy> rowMapper = (rs, rowNum) -> Pharmacy.builder()
            .pharmacyId(rs.getString("pharmacy_id"))
            .pharmacyName(rs.getString("pharmacy_name"))
            .licenseNumber(rs.getString("license_number"))
            .ownerName(rs.getString("owner_name"))
            .phone(rs.getString("phone"))
            .email(rs.getString("email"))
            .address(rs.getString("address"))
            .city(rs.getString("city"))
            .province(rs.getString("province"))
            .country(rs.getString("country"))
            .latitude(rs.getBigDecimal("latitude"))
            .longitude(rs.getBigDecimal("longitude"))
            .is24Hours(rs.getBoolean("is_24_hours"))
            .status(rs.getString("status"))
            .pharmacyChainId(rs.getString("pharmacy_chain_id"))
            .createdBy(rs.getString("created_by"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .pharmaciescol(rs.getString("pharmaciescol"))
            .documentApproval(rs.getString("document_approval"))
            .tags(rs.getString("tags"))
            .taxId(rs.getString("tax_id"))
            .licenseExpiryDate(rs.getDate("license_expiry_date") != null ? rs.getDate("license_expiry_date").toLocalDate() : null)
            .pharmacistName(rs.getString("pharmacist_name"))
            .pharmacistLicenseNumber(rs.getString("pharmacist_license_number"))
            .establishedYear(rs.getObject("established_year") != null ? rs.getInt("established_year") : null)
            .verificationNotes(rs.getString("verification_notes"))
            .build();

    public List<Pharmacy> findAll() {
        return jdbcTemplate.query("SELECT * FROM pharmacies", rowMapper);
    }

    public Optional<Pharmacy> findById(String id) {
        String sql = "SELECT * FROM pharmacies WHERE pharmacy_id = ?";
        List<Pharmacy> list = jdbcTemplate.query(sql, rowMapper, id);
        return list.stream().findFirst();
    }

    public Pharmacy save(Pharmacy pharmacy) {
        if (pharmacy.getPharmacyId() == null) {
            pharmacy.setPharmacyId(java.util.UUID.randomUUID().toString());
            String sql = "INSERT INTO pharmacies (pharmacy_id, pharmacy_name, license_number, owner_name, phone, email, address, city, province, country, latitude, longitude, is_24_hours, status, pharmacy_chain_id, created_by, pharmaciescol, document_approval, tags, tax_id, license_expiry_date, pharmacist_name, pharmacist_license_number, established_year, verification_notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
            jdbcTemplate.update(sql, 
                pharmacy.getPharmacyId(), pharmacy.getPharmacyName(), pharmacy.getLicenseNumber(), pharmacy.getOwnerName(), pharmacy.getPhone(), pharmacy.getEmail(), pharmacy.getAddress(), pharmacy.getCity(), pharmacy.getProvince(), pharmacy.getCountry(), pharmacy.getLatitude(), pharmacy.getLongitude(), pharmacy.getIs24Hours(), pharmacy.getStatus(), pharmacy.getPharmacyChainId(), pharmacy.getCreatedBy(), pharmacy.getPharmaciescol(), pharmacy.getDocumentApproval(), pharmacy.getTags(),
                pharmacy.getTaxId(), pharmacy.getLicenseExpiryDate(), pharmacy.getPharmacistName(), pharmacy.getPharmacistLicenseNumber(), pharmacy.getEstablishedYear(), pharmacy.getVerificationNotes());
        } else {
            String sql = "UPDATE pharmacies SET pharmacy_name = ?, license_number = ?, owner_name = ?, phone = ?, email = ?, address = ?, city = ?, province = ?, country = ?, latitude = ?, longitude = ?, is_24_hours = ?, status = ?, pharmacy_chain_id = ?, created_by = ?, pharmaciescol = ?, document_approval = ?, tags = ?, tax_id = ?, license_expiry_date = ?, pharmacist_name = ?, pharmacist_license_number = ?, established_year = ?, verification_notes = ? WHERE pharmacy_id = ?";
            jdbcTemplate.update(sql, 
                pharmacy.getPharmacyName(), pharmacy.getLicenseNumber(), pharmacy.getOwnerName(), pharmacy.getPhone(), pharmacy.getEmail(), pharmacy.getAddress(), pharmacy.getCity(), pharmacy.getProvince(), pharmacy.getCountry(), pharmacy.getLatitude(), pharmacy.getLongitude(), pharmacy.getIs24Hours(), pharmacy.getStatus(), pharmacy.getPharmacyChainId(), pharmacy.getCreatedBy(), pharmacy.getPharmaciescol(), pharmacy.getDocumentApproval(), pharmacy.getTags(),
                pharmacy.getTaxId(), pharmacy.getLicenseExpiryDate(), pharmacy.getPharmacistName(), pharmacy.getPharmacistLicenseNumber(), pharmacy.getEstablishedYear(), pharmacy.getVerificationNotes(), pharmacy.getPharmacyId());
        }
        return pharmacy;
    }

    public void deleteById(String id) {
        jdbcTemplate.update("DELETE FROM pharmacies WHERE pharmacy_id = ?", id);
    }
}
