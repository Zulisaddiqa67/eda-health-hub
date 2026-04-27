package com.edahpharma.api.service;

import com.edahpharma.api.dto.product.ProductRequest;
import com.edahpharma.api.dto.product.ProductResponse;
import com.edahpharma.api.exception.ResourceNotFoundException;
import com.edahpharma.api.model.Product;
import com.edahpharma.api.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    public List<ProductResponse> getAllProducts() {
        return productRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public ProductResponse getProductById(String id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return mapToResponse(product);
    }

    public ProductResponse createProduct(ProductRequest request) {
        String createdBy = SecurityContextHolder.getContext().getAuthentication().getName();
        Product product = Product.builder()
                .productName(request.getProductName())
                .productType(request.getProductType() != null ? request.getProductType() : "WELLNESS")
                .categoryId(request.getCategoryId())
                .brandName(request.getBrandName())
                .manufacturer(request.getManufacturer())
                .description(request.getDescription())
                .imageUrl(request.getImageUrl())
                .price(request.getPrice())
                .discountPrice(request.getDiscountPrice())
                .stockQuantity(request.getStockQuantity() != null ? request.getStockQuantity() : 0)
                .barcode(request.getBarcode())
                .isPrescriptionRequired(request.getIsPrescriptionRequired() != null ? request.getIsPrescriptionRequired() : false)
                .status(request.getStatus() != null ? request.getStatus() : "ACTIVE")
                .createdBy(createdBy)
                .build();
        Product saved = productRepository.save(product);
        return mapToResponse(saved);
    }

    public ProductResponse updateProduct(String id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        product.setProductName(request.getProductName());
        product.setProductType(request.getProductType());
        product.setCategoryId(request.getCategoryId());
        product.setBrandName(request.getBrandName());
        product.setManufacturer(request.getManufacturer());
        product.setDescription(request.getDescription());
        product.setImageUrl(request.getImageUrl());
        product.setPrice(request.getPrice());
        product.setDiscountPrice(request.getDiscountPrice());
        product.setStockQuantity(request.getStockQuantity());
        product.setBarcode(request.getBarcode());
        product.setIsPrescriptionRequired(request.getIsPrescriptionRequired());
        if (request.getStatus() != null) product.setStatus(request.getStatus());

        Product saved = productRepository.save(product);
        return mapToResponse(saved);
    }

    public void deleteProduct(String id) {
        if (productRepository.findById(id).isEmpty()) {
            throw new ResourceNotFoundException("Product not found with id: " + id);
        }
        productRepository.deleteById(id);
    }

    private ProductResponse mapToResponse(Product product) {
        return ProductResponse.builder()
                .productId(product.getProductId())
                .productName(product.getProductName())
                .productType(product.getProductType())
                .categoryId(product.getCategoryId())
                .brandName(product.getBrandName())
                .manufacturer(product.getManufacturer())
                .description(product.getDescription())
                .price(product.getPrice())
                .discountPrice(product.getDiscountPrice())
                .stockQuantity(product.getStockQuantity())
                .imageUrl(product.getImageUrl())
                .barcode(product.getBarcode())
                .isPrescriptionRequired(product.getIsPrescriptionRequired())
                .status(product.getStatus())
                .createdBy(product.getCreatedBy())
                .createdAt(product.getCreatedAt())
                .updatedAt(product.getUpdatedAt())
                .build();
    }
}
