package com.edahpharma.api.controller;

import com.edahpharma.api.dto.product.ProductRequest;
import com.edahpharma.api.dto.product.ProductResponse;
import com.edahpharma.api.dto.product.ProductBranchStockRequest;
import com.edahpharma.api.service.ProductService;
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

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable String id) {
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }
}
