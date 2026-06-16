package com.edahpharma.api.controller;

import com.edahpharma.api.dto.product.ProductRequest;
import com.edahpharma.api.dto.product.ProductResponse;
import com.edahpharma.api.dto.product.ProductBranchStockRequest;
import com.edahpharma.api.service.ProductService;
import com.edahpharma.api.util.ConfigUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestMethod;

import java.util.List;

@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;
    private final ConfigUtil configUtil;

    @GetMapping
    public ResponseEntity<List<ProductResponse>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }

    @GetMapping("/search")
    public ResponseEntity<List<ProductResponse>> searchProducts(
            @RequestParam("q") String query,
            @RequestParam(value = "limit", defaultValue = "10") int limit
    ) {
        return ResponseEntity.ok(productService.searchProducts(query, limit));
    }

    @GetMapping("/searchproduct")
    public ResponseEntity<List<ProductResponse>> searchProductsAlias(
            @RequestParam("q") String query,
            @RequestParam(value = "limit", defaultValue = "10") int limit
    ) {
        return ResponseEntity.ok(productService.searchProducts(query, limit));
    }

    @GetMapping("/fetch")
    public ResponseEntity<List<ProductResponse>> fetchProducts(
            @RequestParam(value = "q", required = false) String query,
            @RequestParam(value = "limit", defaultValue = "20") int limit
    ) {
        return ResponseEntity.ok(productService.fetchProducts(query, limit));
    }

    @GetMapping("/fetchproduct")
    public ResponseEntity<List<ProductResponse>> fetchProductsAlias(
            @RequestParam(value = "q", required = false) String query,
            @RequestParam(value = "limit", defaultValue = "20") int limit
    ) {
        return ResponseEntity.ok(productService.fetchProducts(query, limit));
    }

    @GetMapping("/nearby")
    public ResponseEntity<List<ProductResponse>> getNearbyProducts(
            @RequestParam java.math.BigDecimal latitude,
            @RequestParam java.math.BigDecimal longitude,
            @RequestParam(value = "limit", defaultValue = "20") int limit,
            @RequestParam(value = "radiusMeters", defaultValue = "25000") double radiusMeters,
            @RequestParam(value = "category", required = false) String category,
            @RequestParam(value = "branchId", required = false) String branchId
    ) {
        double safeRadius = resolveNearbyRadiusMeters(radiusMeters);
        return ResponseEntity.ok(productService.getNearbyProducts(latitude, longitude, safeRadius, limit, category, branchId));
    }

    @GetMapping("/by-category")
    public ResponseEntity<List<ProductResponse>> getProductsByCategory(
            @RequestParam java.math.BigDecimal latitude,
            @RequestParam java.math.BigDecimal longitude,
            @RequestParam(value = "categoryId") String categoryId,
            @RequestParam(value = "limit", defaultValue = "20") int limit,
            @RequestParam(value = "radiusMeters", defaultValue = "25000") double radiusMeters,
            @RequestParam(value = "branchId", required = false) String branchId
    ) {
        double safeRadius = resolveNearbyRadiusMeters(radiusMeters);
        return ResponseEntity.ok(productService.getNearbyProducts(latitude, longitude, safeRadius, limit, categoryId, branchId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductResponse> getProductById(@PathVariable String id) {
        return ResponseEntity.ok(productService.getProductById(id));
    }

    @GetMapping("/{id}/branch-pricing")
    public ResponseEntity<List<ProductBranchStockRequest>> getBranchPricing(@PathVariable String id) {
        return ResponseEntity.ok(productService.getBranchPricingByItemId(id));
    }

    @PostMapping
    public ResponseEntity<ProductResponse> createProduct(@RequestBody ProductRequest request) {
        return new ResponseEntity<>(productService.createProduct(request), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProductResponse> updateProduct(@PathVariable String id, @RequestBody ProductRequest request) {
        return ResponseEntity.ok(productService.updateProduct(id, request));
    }

    @RequestMapping(value = "/{id}/branch-pricing", method = {RequestMethod.PUT, RequestMethod.POST})
    public ResponseEntity<Void> updateBranchPricing(@PathVariable String id, @RequestBody java.util.List<ProductBranchStockRequest> branchPricing) {
        productService.updateBranchPricing(id, branchPricing);
        return ResponseEntity.noContent().build();
    }

    private double resolveNearbyRadiusMeters(double requestedRadiusMeters) {
        String configuredRadiusKm = configUtil.getSpecificConfig("PHARMA_RADIUS_CIRCLE_IN_KM", "value");
        if (configuredRadiusKm != null && !configuredRadiusKm.isBlank()) {
            try {
                return new java.math.BigDecimal(configuredRadiusKm.trim()).multiply(java.math.BigDecimal.valueOf(1000)).doubleValue();
            } catch (NumberFormatException ignored) {
                // Fall back to the requested value if config is malformed.
            }
        }
        return requestedRadiusMeters > 0 ? requestedRadiusMeters : 25000;
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable String id) {
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }
}
