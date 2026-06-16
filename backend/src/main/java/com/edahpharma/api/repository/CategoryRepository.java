package com.edahpharma.api.repository;

import com.edahpharma.api.model.Category;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@Repository
@RequiredArgsConstructor
public class CategoryRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<Category> rowMapper = (rs, rowNum) -> {
        var createdAtTs = rs.getTimestamp("created_at");
        var updatedAtTs = rs.getTimestamp("updated_at");
        return Category.builder()
                .categoryId(rs.getString("category_id"))
                .categoryName(rs.getString("category_name"))
                .parentId(rs.getString("parent_id"))
                .categoryType(rs.getString("category_type"))
                .description(rs.getString("description"))
                .icon(rs.getString("icon"))
                .background(rs.getString("background"))
                .isActive(rs.getBoolean("is_active"))
                .approvalStatus(rs.getString("approval_status"))
                .createdByRole(rs.getString("created_by_role"))
                .createdById(rs.getString("created_by_id"))
                .createdAt(createdAtTs != null ? createdAtTs.toLocalDateTime() : java.time.LocalDateTime.now())
                .updatedAt(updatedAtTs != null ? updatedAtTs.toLocalDateTime() : java.time.LocalDateTime.now())
                .build();
    };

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
            String sql = "INSERT INTO categories (category_id, category_name, parent_id, category_type, description, icon, background, is_active, approval_status, created_by_role, created_by_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
            jdbcTemplate.update(sql, category.getCategoryId(), category.getCategoryName(), category.getParentId(), category.getCategoryType(), category.getDescription(), category.getIcon(), category.getBackground(), category.getIsActive(), 
                category.getApprovalStatus() != null ? category.getApprovalStatus() : "APPROVED", 
                category.getCreatedByRole(), category.getCreatedById());
        } else {
            String sql = "UPDATE categories SET category_name = ?, parent_id = ?, category_type = ?, description = ?, icon = ?, background = ?, is_active = ?, approval_status = ? WHERE category_id = ?";
            jdbcTemplate.update(sql, category.getCategoryName(), category.getParentId(), category.getCategoryType(), category.getDescription(), category.getIcon(), category.getBackground(), category.getIsActive(), category.getApprovalStatus(), category.getCategoryId());
        }
        return category;
    }

    public List<Category> findPendingCategories() {
        String sql = "SELECT * FROM categories WHERE approval_status = 'PENDING'";
        return jdbcTemplate.query(sql, rowMapper);
    }

    public void updateApprovalStatus(String categoryId, String status) {
        String sql = "UPDATE categories SET approval_status = ? WHERE category_id = ?";
        jdbcTemplate.update(sql, status, categoryId);
    }

    public List<Category> findTopLevelByType(String type) {
        if (type == null || type.isEmpty()) {
            String sql = "SELECT * FROM categories WHERE parent_id IS NULL AND is_active = 1 AND approval_status = 'APPROVED'";
            return jdbcTemplate.query(sql, rowMapper);
        }
        if ("PRODUCT".equalsIgnoreCase(type)) {
            String sql = "SELECT * FROM categories WHERE (category_type IS NULL OR UPPER(category_type) <> 'MEDICINE') AND parent_id IS NULL AND is_active = 1 AND approval_status = 'APPROVED'";
            return jdbcTemplate.query(sql, rowMapper);
        }
        String sql = "SELECT * FROM categories WHERE UPPER(COALESCE(category_type, '')) = UPPER(?) AND parent_id IS NULL AND is_active = 1 AND approval_status = 'APPROVED'";
        return jdbcTemplate.query(sql, rowMapper, type);
    }

    public List<Category> findByParentId(String parentId) {
        String sql = "SELECT * FROM categories WHERE parent_id = ? AND is_active = 1 AND approval_status = 'APPROVED'";
        return jdbcTemplate.query(sql, rowMapper, parentId);
    }

    public void deleteById(String id) {
        jdbcTemplate.update("DELETE FROM categories WHERE category_id = ?", id);
    }

    /**
     * Get all category IDs including the specified category and all its subcategories (recursive)
     */
    public List<String> findAllCategoryIdsWithSubcategories(String parentCategoryId) {
        String sql = "WITH RECURSIVE category_tree AS (" +
                "  SELECT category_id FROM categories WHERE category_id = ? " +
                "  UNION ALL " +
                "  SELECT c.category_id FROM categories c " +
                "  INNER JOIN category_tree ct ON c.parent_id = ct.category_id " +
                ") " +
                "SELECT category_id FROM category_tree";
        try {
            return jdbcTemplate.queryForList(sql, String.class, parentCategoryId);
        } catch (Exception e) {
            // Fallback to recursive Java traversal if the database does not support CTEs.
            Set<String> categoryIds = new HashSet<>();
            Deque<String> queue = new ArrayDeque<>();
            categoryIds.add(parentCategoryId);
            queue.add(parentCategoryId);

            while (!queue.isEmpty()) {
                String currentId = queue.poll();
                List<Category> children = findByParentId(currentId);
                for (Category child : children) {
                    if (child.getCategoryId() != null && categoryIds.add(child.getCategoryId())) {
                        queue.add(child.getCategoryId());
                    }
                }
            }

            return new ArrayList<>(categoryIds);
        }
    }
}
