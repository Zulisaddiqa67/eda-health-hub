package com.edahpharma.api.controller;

import com.edahpharma.api.model.BranchDocument;
import com.edahpharma.api.repository.BranchDocumentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/branch/documents")
@RequiredArgsConstructor
public class BranchDocumentController {

    private final BranchDocumentRepository repository;

    @jakarta.annotation.PostConstruct
    public void init() {
        System.out.println("BranchDocumentController initialized at /api/v1/branch/documents");
    }

    @GetMapping("/{branchId}")
    public ResponseEntity<List<BranchDocument>> getByBranch(@PathVariable String branchId) {
        return ResponseEntity.ok(repository.findByBranchId(branchId));
    }

    @PostMapping("/{branchId}")
    public ResponseEntity<Void> addDocument(@PathVariable String branchId, @RequestBody BranchDocument doc) {
        doc.setBranchId(branchId);
        if (doc.getDocumentId() == null) {
            doc.setDocumentId(UUID.randomUUID().toString());
        }
        if (doc.getStatus() == null) {
            doc.setStatus("pending");
        }
        repository.save(doc);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{branchId}/{documentId}")
    public ResponseEntity<Void> deleteDocument(@PathVariable String branchId, @PathVariable String documentId) {
        repository.delete(branchId, documentId);
        return ResponseEntity.ok().build();
    }
}
