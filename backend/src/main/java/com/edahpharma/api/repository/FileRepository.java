package com.edahpharma.api.repository;

import com.edahpharma.api.model.FileRecord;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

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
            .createdAt(rs.getTimestamp("created_at").toLocalDateTime())
            .build();

    public void save(FileRecord file) {
        String sql = "INSERT INTO files (file_id, file_name, original_name, file_path, file_type, file_size, is_public, uploaded_by) " +
                     "VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
        jdbcTemplate.update(sql, file.getFileId(), file.getFileName(), file.getOriginalName(), 
                           file.getFilePath(), file.getFileType(), file.getFileSize(), 
                           file.getIsPublic(), file.getUploadedBy());
    }

    public Optional<FileRecord> findById(String fileId) {
        String sql = "SELECT * FROM files WHERE file_id = ?";
        return jdbcTemplate.query(sql, rowMapper, fileId).stream().findFirst();
    }
}
