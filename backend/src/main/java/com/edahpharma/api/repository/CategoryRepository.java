package com.edahpharma.api.repository;

import com.edahpharma.api.model.Category;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class CategoryRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<Category> rowMapper = (rs, rowNum) -> Category.builder()
            .categoryId(rs.getString("category_id"))
            .categoryName(rs.getString("category_name"))
            .parentId(rs.getString("parent_id"))
            .categoryType(rs.getString("category_type"))
            .description(rs.getString("description"))
            .isActive(rs.getBoolean("is_active"))
            .createdAt(rs.getTimestamp("created_at").toLocalDateTime())
            .updatedAt(rs.getTimestamp("updated_at").toLocalDateTime())
            .build();

    public List<Category> findAll() {
        return jdbcTemplate.query("SELECT * FROM categories", rowMapper);
    }

    public Optional<Category> findById(String id) {
        String sql = "SELECT * FROM categories WHERE category_id = ?";
        List<Category> list = jdbcTemplate.query(sql, rowMapper, id);
        return list.stream().findFirst();
    }

    public Category save(Category category) {
        if (category.getCategoryId() == null) {
            category.setCategoryId(java.util.UUID.randomUUID().toString());
            String sql = "INSERT INTO categories (category_id, category_name, parent_id, category_type, description, is_active) VALUES (?, ?, ?, ?, ?, ?)";
            jdbcTemplate.update(sql, category.getCategoryId(), category.getCategoryName(), category.getParentId(), category.getCategoryType(), category.getDescription(), category.getIsActive());
        } else {
            String sql = "UPDATE categories SET category_name = ?, parent_id = ?, category_type = ?, description = ?, is_active = ? WHERE category_id = ?";
            jdbcTemplate.update(sql, category.getCategoryName(), category.getParentId(), category.getCategoryType(), category.getDescription(), category.getIsActive(), category.getCategoryId());
        }
        return category;
    }

    public void deleteById(String id) {
        jdbcTemplate.update("DELETE FROM categories WHERE category_id = ?", id);
    }
}
