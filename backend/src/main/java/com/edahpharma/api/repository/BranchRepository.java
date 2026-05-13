package com.edahpharma.api.repository;

import com.edahpharma.api.model.Branch;
import com.edahpharma.api.model.BranchWithManager;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class BranchRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<Branch> rowMapper = (rs, rowNum) -> Branch.builder()
            .branchId(rs.getString("branch_id"))
            .branchName(rs.getString("branch_name"))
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
            .branchChainId(rs.getString("chain_id"))
            .createdBy(rs.getString("created_by"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .branchescol(rs.getString("pharmaciescol"))
            .documentApproval(rs.getString("document_approval"))
            .tags(rs.getString("tags"))
            .taxId(rs.getString("tax_id"))
            .licenseExpiryDate(rs.getDate("license_expiry_date") != null ? rs.getDate("license_expiry_date").toLocalDate() : null)
            .pharmacistName(rs.getString("pharmacist_name"))
            .pharmacistLicenseNumber(rs.getString("pharmacist_license_number"))
            .establishedYear(rs.getObject("established_year") != null ? rs.getInt("established_year") : null)
            .verificationNotes(rs.getString("verification_notes"))
            .build();

    private final RowMapper<BranchWithManager> branchWithManagerRowMapper = (rs, rowNum) -> {
        Branch branch = Branch.builder()
                .branchId(rs.getString("branch_id"))
                .branchName(rs.getString("branch_name"))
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
                .branchChainId(rs.getString("chain_id"))
                .createdBy(rs.getString("created_by"))
                .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
                .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
                .branchescol(rs.getString("pharmaciescol"))
                .documentApproval(rs.getString("document_approval"))
                .tags(rs.getString("tags"))
                .taxId(rs.getString("tax_id"))
                .licenseExpiryDate(rs.getDate("license_expiry_date") != null ? rs.getDate("license_expiry_date").toLocalDate() : null)
                .pharmacistName(rs.getString("pharmacist_name"))
                .pharmacistLicenseNumber(rs.getString("pharmacist_license_number"))
                .establishedYear(rs.getObject("established_year") != null ? rs.getInt("established_year") : null)
                .verificationNotes(rs.getString("verification_notes"))
                .build();
        String managerId = rs.getString("manager_id");
        String managerName = rs.getString("manager_name");
        String managerPhone = rs.getString("manager_phone");
        return new BranchWithManager(branch, managerId, managerName, managerPhone);
    };

    public List<Branch> findAll() {
        return jdbcTemplate.query("SELECT * FROM branches", rowMapper);
    }

    public List<Branch> findByChainId(String chainId) {
        return jdbcTemplate.query("SELECT * FROM branches WHERE chain_id = ?", rowMapper, chainId);
    }

    public List<BranchWithManager> findByChainIdWithManager(String chainId) {
        String sql = "SELECT b.*, ub.user_id AS manager_id, u.full_name AS manager_name, u.phone AS manager_phone " +
                "FROM branches b " +
                "LEFT JOIN user_branches ub ON b.branch_id = ub.branch_id " +
                "LEFT JOIN users u ON ub.user_id = u.id " +
                "WHERE b.chain_id = ?";
        return jdbcTemplate.query(sql, branchWithManagerRowMapper, chainId);
    }

    public int assignNullChainBranchesToUserChain(String userId, String chainId) {
        String sql = "UPDATE branches SET chain_id = ? WHERE created_by = ? AND (chain_id IS NULL OR chain_id = '')";
        return jdbcTemplate.update(sql, chainId, userId);
    }

    public Optional<Branch> findById(String id) {
        String sql = "SELECT * FROM branches WHERE branch_id = ?";
        List<Branch> list = jdbcTemplate.query(sql, rowMapper, id);
        return list.stream().findFirst();
    }

    public Branch save(Branch branch) {
        if (branch.getBranchId() == null) {
            branch.setBranchId(java.util.UUID.randomUUID().toString());
            String sql = "INSERT INTO branches (branch_id, branch_name, license_number, owner_name, phone, email, address, city, province, country, latitude, longitude, is_24_hours, status, chain_id, created_by, pharmaciescol, document_approval, tags, tax_id, license_expiry_date, pharmacist_name, pharmacist_license_number, established_year, verification_notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
            jdbcTemplate.update(sql,
                branch.getBranchId(), branch.getBranchName(), branch.getLicenseNumber(), branch.getOwnerName(), branch.getPhone(), branch.getEmail(), branch.getAddress(), branch.getCity(), branch.getProvince(), branch.getCountry(), branch.getLatitude(), branch.getLongitude(), branch.getIs24Hours(), branch.getStatus(), branch.getBranchChainId(), branch.getCreatedBy(), branch.getBranchescol(), branch.getDocumentApproval(), branch.getTags(),
                branch.getTaxId(), branch.getLicenseExpiryDate(), branch.getPharmacistName(), branch.getPharmacistLicenseNumber(), branch.getEstablishedYear(), branch.getVerificationNotes());
        } else {
            String sql = "UPDATE branches SET branch_name = ?, license_number = ?, owner_name = ?, phone = ?, email = ?, address = ?, city = ?, province = ?, country = ?, latitude = ?, longitude = ?, is_24_hours = ?, status = ?, chain_id = ?, created_by = ?, pharmaciescol = ?, document_approval = ?, tags = ?, tax_id = ?, license_expiry_date = ?, pharmacist_name = ?, pharmacist_license_number = ?, established_year = ?, verification_notes = ? WHERE branch_id = ?";
            jdbcTemplate.update(sql,
                branch.getBranchName(), branch.getLicenseNumber(), branch.getOwnerName(), branch.getPhone(), branch.getEmail(), branch.getAddress(), branch.getCity(), branch.getProvince(), branch.getCountry(), branch.getLatitude(), branch.getLongitude(), branch.getIs24Hours(), branch.getStatus(), branch.getBranchChainId(), branch.getCreatedBy(), branch.getBranchescol(), branch.getDocumentApproval(), branch.getTags(),
                branch.getTaxId(), branch.getLicenseExpiryDate(), branch.getPharmacistName(), branch.getPharmacistLicenseNumber(), branch.getEstablishedYear(), branch.getVerificationNotes(), branch.getBranchId());
        }
        return branch;
    }

    public void assignManager(String branchId, String userId, String createdBy) {
        // Remove any existing manager first
        jdbcTemplate.update("DELETE FROM user_branches WHERE branch_id = ?", branchId);
        jdbcTemplate.update(
            "INSERT INTO user_branches (user_id, branch_id, created_by) VALUES (?, ?, ?)",
            userId, branchId, createdBy);
    }

    public void unassignManager(String branchId) {
        jdbcTemplate.update("DELETE FROM user_branches WHERE branch_id = ?", branchId);
    }

    public void deleteById(String id) {
        jdbcTemplate.update("DELETE FROM user_branches WHERE branch_id = ?", id);
        jdbcTemplate.update("DELETE FROM branches WHERE branch_id = ?", id);
    }
}
