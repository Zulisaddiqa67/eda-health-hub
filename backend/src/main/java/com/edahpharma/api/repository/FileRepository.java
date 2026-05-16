package com.edahpharma.api.repository;

import com.edahpharma.api.model.FileRecord;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;
import jakarta.annotation.PostConstruct;

import java.sql.Timestamp;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class FileRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<FileRecord> rowMapper = (rs, rowNum) -> FileRecord.builder()
            .fileId(rs.getString("file_id"))
            .fileName(rs.getString("file_name"))
            .originalName(rs.getString("original_name"))
            .filePath(rs.getString("file_path"))
            .fileType(rs.getString("file_type"))
            .fileSize(rs.getLong("file_size"))
            .isPublic(rs.getBoolean("is_public"))
            .uploadedBy(rs.getString("uploaded_by"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .build();

    @PostConstruct
    public void ensureFilesTableExists() {
        // Keep upload endpoint resilient even when migration scripts were not fully applied.
        String sql = """
                CREATE TABLE IF NOT EXISTS files (
                    file_id VARCHAR(36) PRIMARY KEY,
                    file_name VARCHAR(255) NOT NULL,
                    original_name VARCHAR(255),
                    file_path VARCHAR(1000) NOT NULL,
                    file_type VARCHAR(255),
                    file_size BIGINT,
                    is_public TINYINT(1) DEFAULT 0,
                    uploaded_by VARCHAR(255),
                    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
                """;
        jdbcTemplate.execute(sql);

            // Backfill missing columns when an older files table already exists.
            ensureColumnExists("file_id", "VARCHAR(36)");
            ensureColumnExists("file_name", "VARCHAR(255) NOT NULL");
            ensureColumnExists("original_name", "VARCHAR(255)");
            ensureColumnExists("file_path", "VARCHAR(1000) NOT NULL");
            ensureColumnExists("file_type", "VARCHAR(255)");
            ensureColumnExists("file_size", "BIGINT");
            ensureColumnExists("is_public", "TINYINT(1) DEFAULT 0");
            ensureColumnExists("uploaded_by", "VARCHAR(255)");
            ensureColumnExists("created_at", "TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP");
            }

            private void ensureColumnExists(String columnName, String definition) {
            Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'files' AND COLUMN_NAME = ?",
                Integer.class,
                columnName
            );
            if (count != null && count == 0) {
                jdbcTemplate.execute("ALTER TABLE files ADD COLUMN " + columnName + " " + definition);
            }
    }

    public void save(FileRecord file) {
            String sql = "INSERT INTO files (file_id, file_name, original_name, file_path, file_type, file_size, is_public, uploaded_by, created_at) " +
                     "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
            jdbcTemplate.update(sql,
                file.getFileId(),
                file.getFileName(),
                file.getOriginalName(),
                file.getFilePath(),
                file.getFileType(),
                file.getFileSize(),
                file.getIsPublic(),
                file.getUploadedBy(),
                Timestamp.from(java.time.Instant.now())
            );
    }

    public Optional<FileRecord> findById(String fileId) {
        String sql = "SELECT * FROM files WHERE file_id = ?";
        return jdbcTemplate.query(sql, rowMapper, fileId).stream().findFirst();
    }
}
