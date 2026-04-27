package com.edahpharma.api.controller;

import com.edahpharma.api.model.PharmacyDocument;
import com.edahpharma.api.repository.PharmacyDocumentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/pharmacy/documents")
@RequiredArgsConstructor
public class PharmacyDocumentController {

    private final PharmacyDocumentRepository repository;

    @jakarta.annotation.PostConstruct
    public void init() {
        System.out.println("PharmacyDocumentController initialized at /api/v1/pharmacy/documents");
    }

    @GetMapping("/{pharmacyId}")
    public ResponseEntity<List<PharmacyDocument>> getByPharmacy(@PathVariable String pharmacyId) {
        return ResponseEntity.ok(repository.findByPharmacyId(pharmacyId));
    }

    @PostMapping("/{pharmacyId}")
    public ResponseEntity<Void> addDocument(@PathVariable String pharmacyId, @RequestBody PharmacyDocument doc) {
        doc.setPharmacyId(pharmacyId);
        if (doc.getDocumentId() == null) {
            doc.setDocumentId(UUID.randomUUID().toString());
        }
        if (doc.getStatus() == null) {
            doc.setStatus("pending");
        }
        repository.save(doc);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{pharmacyId}/{documentId}")
    public ResponseEntity<Void> deleteDocument(@PathVariable String pharmacyId, @PathVariable String documentId) {
        repository.delete(pharmacyId, documentId);
        return ResponseEntity.ok().build();
    }
}
