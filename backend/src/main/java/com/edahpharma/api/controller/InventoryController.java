package com.edahpharma.api.controller;

import com.edahpharma.api.dto.inventory.UnifiedInventoryResponse;
import com.edahpharma.api.service.InventoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
@RequiredArgsConstructor
public class InventoryController {

    private final InventoryService inventoryService;

    @GetMapping("/branch/{branchId}")
    public ResponseEntity<List<UnifiedInventoryResponse>> getBranchInventory(@PathVariable String branchId) {
        return ResponseEntity.ok(inventoryService.getBranchInventory(branchId));
    }
}
