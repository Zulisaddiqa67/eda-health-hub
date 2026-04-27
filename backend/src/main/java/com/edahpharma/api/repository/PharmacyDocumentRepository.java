package com.edahpharma.api.repository;

import com.edahpharma.api.model.PharmacyDocument;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
@RequiredArgsConstructor
public class PharmacyDocumentRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<PharmacyDocument> rowMapper = (rs, rowNum) -> PharmacyDocument.builder()
            .pharmacyId(rs.getString("pharmacy_id"))
            .documentId(rs.getString("document_id"))
            .fileId(rs.getString("file_id"))
            .documentType(rs.getString("document_type"))
            .status(rs.getString("status"))
            .reason(rs.getString("reason"))
            .createdBy(rs.getString("created_by"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .uploadedAt(rs.getTimestamp("uploaded_at") != null ? rs.getTimestamp("uploaded_at").toLocalDateTime() : null)
            .build();

    public List<PharmacyDocument> findByPharmacyId(String pharmacyId) {
        String sql = "SELECT * FROM pharmacy_document WHERE pharmacy_id = ?";
        return jdbcTemplate.query(sql, rowMapper, pharmacyId);
    }

    public void save(PharmacyDocument doc) {
        String sql = "INSERT INTO pharmacy_document (pharmacy_id, document_id, file_id, document_type, status, reason, created_by) VALUES (?, ?, ?, ?, ?, ?, ?) " +
                     "ON DUPLICATE KEY UPDATE file_id = VALUES(file_id), document_type = VALUES(document_type), status = VALUES(status), reason = VALUES(reason)";
        jdbcTemplate.update(sql, doc.getPharmacyId(), doc.getDocumentId(), doc.getFileId(), doc.getDocumentType(), doc.getStatus(), doc.getReason(), doc.getCreatedBy());
    }

    public void delete(String pharmacyId, String documentId) {
        jdbcTemplate.update("DELETE FROM pharmacy_document WHERE pharmacy_id = ? AND document_id = ?", pharmacyId, documentId);
    }
}
