package com.edahpharma.api.repository;

import com.edahpharma.api.model.Product;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.Collections;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
@RequiredArgsConstructor
public class ProductRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<Product> rowMapper = (rs, rowNum) -> Product.builder()
            .productId(rs.getString("product_id"))
            .productName(rs.getString("product_name"))
            .productSku(rs.getString("product_sku"))
            .productType(rs.getString("product_type"))
            .categoryId(rs.getString("category_id"))
            .categoryName(rs.getString("category_name"))
            .brandName(rs.getString("brand_name"))
            .manufacturer(rs.getString("manufacturer"))
            .activeSalt(rs.getString("active_salt"))
            .saltStrength(rs.getString("salt_strength"))
            .dosageForm(rs.getString("dosage_form"))
            .packSize(rs.getString("pack_size"))
            .description(rs.getString("description"))
            .imageUrl(rs.getString("image_url"))
            .fileId(rs.getString("file_id"))
            .isPrescriptionRequired(rs.getObject("is_prescription_required") == null ? null : rs.getBoolean("is_prescription_required"))
            .status(rs.getString("status"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .createdBy(rs.getString("created_by"))
            .stockQuantity(rs.getInt("stock_quantity"))
            .minPrice(rs.getBigDecimal("min_price"))
            .maxPrice(rs.getBigDecimal("max_price"))
            .price(rs.getBigDecimal("min_price"))
            .minStockLevel(rs.getInt("min_stocks"))
            .build();

    private static final String BASE_SELECT = """
            SELECT p.product_id,
                   p.product_name,
                   p.product_sku,
                   p.product_type,
                   p.category_id,
                   c.category_name,
                   p.brand_name,
                   p.manufacturer,
                   p.active_salt,
                   p.salt_strength,
                   p.dosage_form,
                   p.pack_size,
                   p.description,
                   p.image_url,
                   p.file_id,
                   p.is_prescription_required,
                   p.status,
                   p.created_at,
                   p.updated_at,
                   p.created_by,
                   COALESCE(chain_inv.total_stock, inv.total_stock, 0) AS stock_quantity,
                   COALESCE(chain_inv.min_price, inv.min_price) AS min_price,
                   COALESCE(chain_inv.max_price, inv.max_price) AS max_price,
                   COALESCE(chain_inv.min_stocks, 0) AS min_stocks
            FROM products p
            LEFT JOIN categories c ON c.category_id = p.category_id
            LEFT JOIN (
                SELECT item_id,
                       SUM(stocks) AS total_stock,
                       MIN(price) AS min_price,
                       MAX(price) AS max_price
                FROM branches_stock_price
                WHERE item_type = 'PRODUCT'
                GROUP BY item_id
            ) inv ON inv.item_id = p.product_id
            LEFT JOIN (
                SELECT product_id,
                       SUM(available_stocks) AS total_stock,
                       MIN(price) AS min_price,
                       MAX(price) AS max_price,
                       MIN(min_stocks) AS min_stocks
                FROM chain_product_details
                GROUP BY product_id
            ) chain_inv ON chain_inv.product_id = p.product_id
            """;

            private static final String CHAIN_SELECT = """
                 SELECT p.product_id,
                     p.product_name,
                     p.product_sku,
                     p.product_type,
                     p.category_id,
                     c.category_name,
                     p.brand_name,
                     p.manufacturer,
                     p.active_salt,
                     p.salt_strength,
                     p.dosage_form,
                     p.pack_size,
                     p.description,
                     p.image_url,
                     p.file_id,
                     p.is_prescription_required,
                     p.status,
                     p.created_at,
                     p.updated_at,
                     p.created_by,
                     COALESCE(chain_inv.total_stock, 0) AS stock_quantity,
                     chain_inv.min_price AS min_price,
                     chain_inv.max_price AS max_price,
                     COALESCE(chain_inv.min_stocks, 0) AS min_stocks
                 FROM products p
                 LEFT JOIN categories c ON c.category_id = p.category_id
                 LEFT JOIN categories pc ON pc.category_id = c.parent_id
                 JOIN (
                  SELECT product_id,
                      SUM(available_stocks) AS total_stock,
                      MIN(price) AS min_price,
                      MAX(price) AS max_price,
                      MIN(min_stocks) AS min_stocks
                  FROM chain_product_details
                  WHERE chain_id = ?
                  GROUP BY product_id
                 ) chain_inv ON chain_inv.product_id = p.product_id
                 """;

            private static final String BRANCH_SELECT = """
                 SELECT p.product_id,
                     p.product_name,
                     p.product_sku,
                     p.product_type,
                     p.category_id,
                     c.category_name,
                     p.brand_name,
                     p.manufacturer,
                     p.active_salt,
                     p.salt_strength,
                     p.dosage_form,
                     p.pack_size,
                     p.description,
                     p.image_url,
                     p.file_id,
                     p.is_prescription_required,
                     p.status,
                     p.created_at,
                     p.updated_at,
                     p.created_by,
                     COALESCE(branch_inv.total_stock, 0) AS stock_quantity,
                     branch_inv.min_price AS min_price,
                     branch_inv.max_price AS max_price,
                     COALESCE(branch_inv.min_stocks, 0) AS min_stocks
                 FROM products p
                 LEFT JOIN categories c ON c.category_id = p.category_id
                 LEFT JOIN categories pc ON pc.category_id = c.parent_id
                 JOIN (
                  SELECT item_id AS product_id,
                      SUM(stocks) AS total_stock,
                      MIN(price) AS min_price,
                      MAX(price) AS max_price,
                      MIN(min_stock) AS min_stocks
                  FROM branches_stock_price
                  WHERE branch_id = ? AND item_type = 'PRODUCT'
                  GROUP BY item_id
                 ) branch_inv ON branch_inv.product_id = p.product_id
                 """;

            private static final String BRANCH_IDS_SELECT = """
                 SELECT p.product_id,
                     p.product_name,
                     p.product_sku,
                     p.product_type,
                     p.category_id,
                     c.category_name,
                     p.brand_name,
                     p.manufacturer,
                     p.active_salt,
                     p.salt_strength,
                     p.dosage_form,
                     p.pack_size,
                     p.description,
                     p.image_url,
                     p.file_id,
                     p.is_prescription_required,
                     p.status,
                     p.created_at,
                     p.updated_at,
                     p.created_by,
                     COALESCE(branch_inv.total_stock, 0) AS stock_quantity,
                     branch_inv.min_price AS min_price,
                     branch_inv.max_price AS max_price,
                     COALESCE(branch_inv.min_stocks, 0) AS min_stocks
                 FROM products p
                 LEFT JOIN categories c ON c.category_id = p.category_id
                 LEFT JOIN categories pc ON pc.category_id = c.parent_id
                 JOIN (
                  SELECT item_id AS product_id,
                      SUM(stocks) AS total_stock,
                      MIN(price) AS min_price,
                      MAX(price) AS max_price,
                      MIN(min_stock) AS min_stocks
                  FROM branches_stock_price
                  WHERE branch_id IN (%s) AND item_type = 'PRODUCT'
                  GROUP BY item_id
                 ) branch_inv ON branch_inv.product_id = p.product_id
                 """;

    public List<Product> findAll() {
        String sql = BASE_SELECT + " ORDER BY p.updated_at DESC";
        return jdbcTemplate.query(sql, rowMapper);
    }

    public List<Product> findAllByChainId(String chainId) {
        String sql = CHAIN_SELECT + " ORDER BY p.updated_at DESC";
        return jdbcTemplate.query(sql, rowMapper, chainId);
    }

    public List<Product> findAllByBranchId(String branchId) {
        String sql = BRANCH_SELECT + " ORDER BY p.updated_at DESC";
        return jdbcTemplate.query(sql, rowMapper, branchId);
    }

    public List<Product> findAllByBranchIdAndCategory(String branchId, String categoryName) {
        String sql = BRANCH_SELECT + " WHERE (LOWER(c.category_name) LIKE ? OR LOWER(pc.category_name) LIKE ? OR LOWER(p.product_type) LIKE ? OR LOWER(p.brand_name) LIKE ?) ORDER BY p.updated_at DESC";
        String normalizedCategory = categoryName == null ? "" : "%" + categoryName.trim().toLowerCase() + "%";
        return jdbcTemplate.query(sql, rowMapper, branchId, normalizedCategory, normalizedCategory, normalizedCategory, normalizedCategory);
    }

    public List<Product> findAllByBranchIds(List<String> branchIds) {
        if (branchIds == null || branchIds.isEmpty()) {
            return List.of();
        }
        String placeholders = String.join(",", Collections.nCopies(branchIds.size(), "?"));
        String sql = String.format(BRANCH_IDS_SELECT, placeholders) + " ORDER BY p.updated_at DESC";
        return jdbcTemplate.query(sql, rowMapper, branchIds.toArray());
    }

    public List<Product> findAllByBranchIdsAndCategory(List<String> branchIds, String categoryName) {
        if (branchIds == null || branchIds.isEmpty()) {
            return List.of();
        }
        String placeholders = String.join(",", Collections.nCopies(branchIds.size(), "?"));
        String sql = String.format(BRANCH_IDS_SELECT, placeholders) + " WHERE (LOWER(c.category_name) LIKE ? OR LOWER(pc.category_name) LIKE ? OR LOWER(p.product_type) LIKE ? OR LOWER(p.brand_name) LIKE ?) ORDER BY p.updated_at DESC";
        String normalizedCategory = categoryName == null ? "" : "%" + categoryName.trim().toLowerCase() + "%";
        Object[] params = new Object[branchIds.size() + 4];
        int index = 0;
        for (String branchId : branchIds) {
            params[index++] = branchId;
        }
        params[index++] = normalizedCategory;
        params[index++] = normalizedCategory;
        params[index++] = normalizedCategory;
        params[index] = normalizedCategory;
        return jdbcTemplate.query(sql, rowMapper, params);
    }

    public List<Product> findAllByChainIdAndCategory(String chainId, String categoryName) {
        String sql = CHAIN_SELECT + " WHERE (LOWER(c.category_name) LIKE ? OR LOWER(pc.category_name) LIKE ? OR LOWER(p.product_type) LIKE ? OR LOWER(p.brand_name) LIKE ?) ORDER BY p.updated_at DESC";
        String normalizedCategory = categoryName == null ? "" : "%" + categoryName.trim().toLowerCase() + "%";
        return jdbcTemplate.query(sql, rowMapper, chainId, normalizedCategory, normalizedCategory, normalizedCategory, normalizedCategory);
    }

    public Optional<Product> findById(String id) {
        String sql = BASE_SELECT + " WHERE p.product_id = ?";
        List<Product> list = jdbcTemplate.query(sql, rowMapper, id);
        return list.stream().findFirst();
    }

    public Optional<Product> findByIdAndChainId(String id, String chainId) {
        String sql = CHAIN_SELECT + " WHERE p.product_id = ?";
        List<Product> list = jdbcTemplate.query(sql, rowMapper, chainId, id);
        return list.stream().findFirst();
    }

    public List<Product> searchByKeyword(String keyword, int limit) {
        String q = keyword == null ? "" : keyword.trim().toLowerCase();
        if (q.length() < 3) {
            return List.of();
        }

        String sql = """
                SELECT p.product_id,
                       p.product_name,
                       p.product_sku,
                       p.product_type,
                       p.category_id,
                       c.category_name,
                       p.brand_name,
                       p.manufacturer,
                       p.active_salt,
                       p.salt_strength,
                       p.dosage_form,
                       p.pack_size,
                       p.description,
                       p.image_url,
                       p.file_id,
                       p.is_prescription_required,
                       p.status,
                       p.created_at,
                       p.updated_at,
                       p.created_by,
                       COALESCE(chain_inv.total_stock, inv.total_stock, 0) AS stock_quantity,
                       COALESCE(chain_inv.min_price, inv.min_price) AS min_price,
                       COALESCE(chain_inv.max_price, inv.max_price) AS max_price,
                       COALESCE(chain_inv.min_stocks, 0) AS min_stocks
                FROM products p
                LEFT JOIN categories c ON c.category_id = p.category_id
                LEFT JOIN (
                    SELECT item_id,
                           SUM(stocks) AS total_stock,
                           MIN(price) AS min_price,
                           MAX(price) AS max_price
                    FROM branches_stock_price
                    WHERE item_type = 'PRODUCT'
                    GROUP BY item_id
                ) inv ON inv.item_id = p.product_id
                LEFT JOIN (
                    SELECT product_id,
                           SUM(available_stocks) AS total_stock,
                           MIN(price) AS min_price,
                           MAX(price) AS max_price,
                           MIN(min_stocks) AS min_stocks
                    FROM chain_product_details
                    GROUP BY product_id
                ) chain_inv ON chain_inv.product_id = p.product_id
                WHERE LOWER(p.product_name) LIKE CONCAT('%', ?, '%')
                   OR LOWER(COALESCE(p.product_sku, '')) LIKE CONCAT('%', ?, '%')
                   OR LOWER(COALESCE(p.active_salt, '')) LIKE CONCAT('%', ?, '%')
                ORDER BY
                    CASE
                        WHEN LOWER(p.product_name) = ? THEN 100
                        WHEN LOWER(p.product_name) LIKE CONCAT(?, '%') THEN 90
                        WHEN LOWER(COALESCE(p.product_sku, '')) LIKE CONCAT(?, '%') THEN 80
                        WHEN LOWER(COALESCE(p.active_salt, '')) LIKE CONCAT(?, '%') THEN 70
                        ELSE 50
                    END DESC,
                    p.product_name ASC
                LIMIT ?
                """;

        return jdbcTemplate.query(sql, rowMapper, q, q, q, q, q, q, q, limit);
    }

    public List<Product> searchByKeywordAndChainId(String keyword, int limit, String chainId) {
        String q = keyword == null ? "" : keyword.trim().toLowerCase();
        if (q.length() < 3) {
            return List.of();
        }

        String sql = """
                SELECT p.product_id,
                       p.product_name,
                       p.product_sku,
                       p.product_type,
                       p.category_id,
                       c.category_name,
                       p.brand_name,
                       p.manufacturer,
                       p.active_salt,
                       p.salt_strength,
                       p.dosage_form,
                       p.pack_size,
                       p.description,
                       p.image_url,
                       p.file_id,
                       p.is_prescription_required,
                       p.status,
                       p.created_at,
                       p.updated_at,
                       p.created_by,
                       COALESCE(chain_inv.total_stock, 0) AS stock_quantity,
                       chain_inv.min_price AS min_price,
                       chain_inv.max_price AS max_price,
                       COALESCE(chain_inv.min_stocks, 0) AS min_stocks
                FROM products p
                LEFT JOIN categories c ON c.category_id = p.category_id
                JOIN (
                    SELECT product_id,
                           SUM(available_stocks) AS total_stock,
                           MIN(price) AS min_price,
                           MAX(price) AS max_price,
                           MIN(min_stocks) AS min_stocks
                    FROM chain_product_details
                    WHERE chain_id = ?
                    GROUP BY product_id
                ) chain_inv ON chain_inv.product_id = p.product_id
                WHERE LOWER(p.product_name) LIKE CONCAT('%', ?, '%')
                   OR LOWER(COALESCE(p.product_sku, '')) LIKE CONCAT('%', ?, '%')
                   OR LOWER(COALESCE(p.active_salt, '')) LIKE CONCAT('%', ?, '%')
                ORDER BY
                    CASE
                        WHEN LOWER(p.product_name) = ? THEN 100
                        WHEN LOWER(p.product_name) LIKE CONCAT(?, '%') THEN 90
                        WHEN LOWER(COALESCE(p.product_sku, '')) LIKE CONCAT(?, '%') THEN 80
                        WHEN LOWER(COALESCE(p.active_salt, '')) LIKE CONCAT(?, '%') THEN 70
                        ELSE 50
                    END DESC,
                    p.product_name ASC
                LIMIT ?
                """;

        return jdbcTemplate.query(sql, rowMapper, chainId, q, q, q, q, q, q, q, limit);
    }

    private String toNullIfEmpty(String str) {
        return (str == null || str.trim().isEmpty()) ? null : str.trim();
    }

    public Product save(Product product) {
        String categoryId = toNullIfEmpty(product.getCategoryId());
        String productSku = toNullIfEmpty(product.getProductSku());
        String brandName = toNullIfEmpty(product.getBrandName());
        String manufacturer = toNullIfEmpty(product.getManufacturer());
        String activeSalt = toNullIfEmpty(product.getActiveSalt());
        String saltStrength = toNullIfEmpty(product.getSaltStrength());
        String dosageForm = toNullIfEmpty(product.getDosageForm());
        String packSize = toNullIfEmpty(product.getPackSize());
        String description = toNullIfEmpty(product.getDescription());
        String imageUrl = toNullIfEmpty(product.getImageUrl());
        String fileId = toNullIfEmpty(product.getFileId());
        Boolean isRx = product.getIsPrescriptionRequired() != null ? product.getIsPrescriptionRequired() : Boolean.FALSE;
        String status = toNullIfEmpty(product.getStatus()) != null ? product.getStatus() : "ACTIVE";
        String productType = toNullIfEmpty(product.getProductType()) != null ? product.getProductType() : "WELLNESS";

        if (product.getProductId() == null || product.getProductId().isBlank()) {
            product.setProductId(UUID.randomUUID().toString());
            String sql = """
                    INSERT INTO products (
                        product_id, product_name, product_sku, product_type, category_id,
                        brand_name, manufacturer, active_salt, salt_strength, dosage_form,
                        pack_size, description, image_url, file_id,
                        is_prescription_required, status, created_by
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """;
            jdbcTemplate.update(
                    sql,
                    product.getProductId(), product.getProductName(), productSku, productType, categoryId,
                    brandName, manufacturer, activeSalt, saltStrength, dosageForm,
                    packSize, description, imageUrl, fileId,
                    isRx, status, product.getCreatedBy()
            );
        } else {
            String sql = """
                    UPDATE products
                    SET product_name = ?,
                        product_sku = ?,
                        product_type = ?,
                        category_id = ?,
                        brand_name = ?,
                        manufacturer = ?,
                        active_salt = ?,
                        salt_strength = ?,
                        dosage_form = ?,
                        pack_size = ?,
                        description = ?,
                        image_url = ?,
                        file_id = ?,
                        is_prescription_required = ?,
                        status = ?
                    WHERE product_id = ?
                    """;
            jdbcTemplate.update(
                    sql,
                    product.getProductName(), productSku, productType, categoryId,
                    brandName, manufacturer, activeSalt, saltStrength, dosageForm,
                    packSize, description, imageUrl, fileId,
                    isRx, status, product.getProductId()
            );
        }

        return product;
    }

    public void saveProductImage(String productId, String fileId) {
        String sql = """
                INSERT INTO product_images (product_id, file_id)
                SELECT ?, ?
                WHERE NOT EXISTS (
                    SELECT 1 FROM product_images WHERE product_id = ? AND file_id = ?
                )
                """;
        jdbcTemplate.update(sql, productId, fileId, productId, fileId);
    }

    public List<String> findImageUrls(String productId) {
        String sql = """
                SELECT CASE
                           WHEN f.is_public = 1 THEN CONCAT('/api/files/public/', f.file_name)
                           ELSE CONCAT('/api/files/public-proxy/', f.file_id)
                       END AS image_url
                FROM product_images pi
                JOIN files f ON f.file_id = pi.file_id
                WHERE pi.product_id = ?
                ORDER BY pi.created_at ASC
                """;
        return jdbcTemplate.query(sql, (rs, rowNum) -> rs.getString("image_url"), productId);
    }

    public Optional<String> resolveImageUrlByFileId(String fileId) {
        String sql = """
                SELECT CASE
                           WHEN f.is_public = 1 THEN CONCAT('/api/files/public/', f.file_name)
                           ELSE CONCAT('/api/files/public-proxy/', f.file_id)
                       END AS image_url
                FROM files f
                WHERE f.file_id = ?
                """;
        List<String> urls = jdbcTemplate.query(sql, (rs, rowNum) -> rs.getString("image_url"), fileId);
        return urls.stream().findFirst();
    }

    public void linkVariant(String parentProductId, String productVariantId) {
        String sql = """
                INSERT INTO product_variants (product_id, product_variant_id)
                SELECT ?, ?
                WHERE NOT EXISTS (
                    SELECT 1 FROM product_variants WHERE product_id = ? AND product_variant_id = ?
                )
                """;
        jdbcTemplate.update(sql, parentProductId, productVariantId, parentProductId, productVariantId);
    }

    public void unlinkVariantByVariantId(String productVariantId) {
        jdbcTemplate.update("DELETE FROM product_variants WHERE product_variant_id = ?", productVariantId);
    }

    public Optional<String> findParentProductId(String productVariantId) {
        String sql = "SELECT product_id FROM product_variants WHERE product_variant_id = ? LIMIT 1";
        List<String> ids = jdbcTemplate.query(sql, (rs, rowNum) -> rs.getString("product_id"), productVariantId);
        return ids.stream().findFirst();
    }

    public List<String> findVariantIdsByParentProductId(String parentProductId) {
        String sql = "SELECT product_variant_id FROM product_variants WHERE product_id = ?";
        return jdbcTemplate.query(sql, (rs, rowNum) -> rs.getString("product_variant_id"), parentProductId);
    }

    public void deleteById(String id) {
        jdbcTemplate.update("DELETE FROM product_variants WHERE product_id = ? OR product_variant_id = ?", id, id);
        jdbcTemplate.update("DELETE FROM product_images WHERE product_id = ?", id);
        jdbcTemplate.update("DELETE FROM chain_product_details WHERE product_id = ?", id);
        jdbcTemplate.update("DELETE FROM branches_stock_price WHERE item_id = ? AND item_type = 'PRODUCT'", id);
        jdbcTemplate.update("DELETE FROM products WHERE product_id = ?", id);
    }

    /**
     * Find all products by branch ID and category IDs (including subcategories)
     */
    public List<Product> findAllByBranchIdAndCategoryIds(String branchId, List<String> categoryIds) {
        if (categoryIds == null || categoryIds.isEmpty()) {
            return findAllByBranchId(branchId);
        }
        String placeholders = String.join(",", Collections.nCopies(categoryIds.size(), "?"));
        String sql = BRANCH_SELECT + " WHERE p.category_id IN (" + placeholders + ") ORDER BY p.updated_at DESC";
        Object[] params = new Object[categoryIds.size() + 1];
        params[0] = branchId;
        int index = 1;
        for (String categoryId : categoryIds) {
            params[index++] = categoryId;
        }
        return jdbcTemplate.query(sql, rowMapper, params);
    }

    /**
     * Find all products by branch IDs and category IDs (including subcategories)
     */
    public List<Product> findAllByBranchIdsAndCategoryIds(List<String> branchIds, List<String> categoryIds) {
        if (branchIds == null || branchIds.isEmpty()) {
            return List.of();
        }
        if (categoryIds == null || categoryIds.isEmpty()) {
            return findAllByBranchIds(branchIds);
        }
        String branchPlaceholders = String.join(",", Collections.nCopies(branchIds.size(), "?"));
        String categoryPlaceholders = String.join(",", Collections.nCopies(categoryIds.size(), "?"));
        String sql = String.format(BRANCH_IDS_SELECT, branchPlaceholders) + " WHERE p.category_id IN (" + categoryPlaceholders + ") ORDER BY p.updated_at DESC";
        Object[] params = new Object[branchIds.size() + categoryIds.size()];
        int index = 0;
        for (String branchId : branchIds) {
            params[index++] = branchId;
        }
        for (String categoryId : categoryIds) {
            params[index++] = categoryId;
        }
        return jdbcTemplate.query(sql, rowMapper, params);
    }

    /**
     * Find all products by chain ID and category IDs (including subcategories)
     */
    public List<Product> findAllByChainIdAndCategoryIds(String chainId, List<String> categoryIds) {
        if (categoryIds == null || categoryIds.isEmpty()) {
            return findAllByChainId(chainId);
        }
        String placeholders = String.join(",", Collections.nCopies(categoryIds.size(), "?"));
        String sql = CHAIN_SELECT + " WHERE p.category_id IN (" + placeholders + ") ORDER BY p.updated_at DESC";
        Object[] params = new Object[categoryIds.size() + 1];
        params[0] = chainId;
        int index = 1;
        for (String categoryId : categoryIds) {
            params[index++] = categoryId;
        }
        return jdbcTemplate.query(sql, rowMapper, params);
    }
}
