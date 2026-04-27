package com.edahpharma.api.repository;

import com.edahpharma.api.model.Product;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class ProductRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<Product> rowMapper = (rs, rowNum) -> Product.builder()
            .productId(rs.getString("product_id"))
            .productName(rs.getString("product_name"))
            .productType(rs.getString("product_type"))
            .categoryId(rs.getString("category_id"))
            .brandName(rs.getString("brand_name"))
            .manufacturer(rs.getString("manufacturer"))
            .description(rs.getString("description"))
            .price(rs.getBigDecimal("price"))
            .discountPrice(rs.getBigDecimal("discount_price"))
            .stockQuantity(rs.getInt("stock_quantity"))
            .imageUrl(rs.getString("image_url"))
            .barcode(rs.getString("barcode"))
            .isPrescriptionRequired(rs.getBoolean("is_prescription_required"))
            .status(rs.getString("status"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .createdBy(rs.getString("created_by"))
            .build();

    public List<Product> findAll() {
        return jdbcTemplate.query("SELECT * FROM products", rowMapper);
    }

    public Optional<Product> findById(String id) {
        String sql = "SELECT * FROM products WHERE product_id = ?";
        List<Product> list = jdbcTemplate.query(sql, rowMapper, id);
        return list.stream().findFirst();
    }

    private String toNullIfEmpty(String str) {
        return (str == null || str.trim().isEmpty()) ? null : str;
    }

    public Product save(Product product) {
        String catId = toNullIfEmpty(product.getCategoryId());
        if (product.getProductId() == null) {
            product.setProductId(java.util.UUID.randomUUID().toString());
            String sql = "INSERT INTO products (product_id, product_name, product_type, category_id, brand_name, manufacturer, description, price, discount_price, stock_quantity, image_url, barcode, is_prescription_required, status, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
            jdbcTemplate.update(sql, 
                product.getProductId(), product.getProductName(), product.getProductType(), catId, product.getBrandName(), product.getManufacturer(), product.getDescription(), product.getPrice(), product.getDiscountPrice(), product.getStockQuantity(), product.getImageUrl(), product.getBarcode(), product.getIsPrescriptionRequired(), product.getStatus(), product.getCreatedBy());
        } else {
            String sql = "UPDATE products SET product_name = ?, product_type = ?, category_id = ?, brand_name = ?, manufacturer = ?, description = ?, price = ?, discount_price = ?, stock_quantity = ?, image_url = ?, barcode = ?, is_prescription_required = ?, status = ?, created_by = ? WHERE product_id = ?";
            jdbcTemplate.update(sql, 
                product.getProductName(), product.getProductType(), catId, product.getBrandName(), product.getManufacturer(), product.getDescription(), product.getPrice(), product.getDiscountPrice(), product.getStockQuantity(), product.getImageUrl(), product.getBarcode(), product.getIsPrescriptionRequired(), product.getStatus(), product.getCreatedBy(), product.getProductId());
        }
        return product;
    }

    public void deleteById(String id) {
        jdbcTemplate.update("DELETE FROM products WHERE product_id = ?", id);
    }
}
