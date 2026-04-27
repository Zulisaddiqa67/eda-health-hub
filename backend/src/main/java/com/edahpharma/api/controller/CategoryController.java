package com.edahpharma.api.controller;

import com.edahpharma.api.model.Category;
import com.edahpharma.api.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryRepository categoryRepository;

    @jakarta.annotation.PostConstruct
    public void init() {
        System.out.println("CategoryController initialized at /api/v1/categories");
    }

    @GetMapping
    public ResponseEntity<List<Category>> getTopLevelCategories(@RequestParam String type) {
        return ResponseEntity.ok(categoryRepository.findTopLevelByType(type));
    }

    @GetMapping("/{parentId}/children")
    public ResponseEntity<List<Category>> getSubCategories(@PathVariable String parentId) {
        return ResponseEntity.ok(categoryRepository.findByParentId(parentId));
    }

    @GetMapping("/pending")
    public ResponseEntity<List<Category>> getPendingCategories() {
        return ResponseEntity.ok(categoryRepository.findPendingCategories());
    }

    @GetMapping("/all")
    public ResponseEntity<List<Category>> getAllCategories() {
        System.out.println("GET /api/v1/categories/all called");
        return ResponseEntity.ok(categoryRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Category> getCategory(@PathVariable String id) {
        return categoryRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Category> createCategory(@RequestBody Category category) {
        // Logic for approval requirement can be added here or in service
        if (!"SUPER_ADMIN".equals(category.getCreatedByRole())) {
            category.setApprovalStatus("PENDING");
        } else {
            category.setApprovalStatus("APPROVED");
        }
        return ResponseEntity.ok(categoryRepository.save(category));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Void> updateStatus(@PathVariable String id, @RequestParam String status) {
        categoryRepository.updateApprovalStatus(id, status);
        return ResponseEntity.ok().build();
    }
}
