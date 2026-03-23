package com.example.Business.management.controller;

import com.example.Business.management.dto.StockMovementDto;
import com.example.Business.management.service.StockMovementService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/inventory")
@RequiredArgsConstructor
public class InventoryController {

    private final StockMovementService stockMovementService;

    // Removed methods that require additional service methods not in interface

    @GetMapping("/movements/product/{productId}")
    public ResponseEntity<List<StockMovementDto>> getStockMovementsByProduct(@PathVariable UUID productId) {
        List<StockMovementDto> movements = stockMovementService.getStockMovementsByProduct(productId);
        return ResponseEntity.ok(movements);
    }

    @GetMapping("/movements/warehouse/{warehouseId}")
    public ResponseEntity<List<StockMovementDto>> getStockMovementsByWarehouse(@PathVariable UUID warehouseId) {
        List<StockMovementDto> movements = stockMovementService.getStockMovementsByWarehouse(warehouseId);
        return ResponseEntity.ok(movements);
    }

    @GetMapping("/movements/date-range")
    public ResponseEntity<List<StockMovementDto>> getStockMovementsByDateRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        List<StockMovementDto> movements = stockMovementService.getStockMovementsByDateRange(startDate, endDate);
        return ResponseEntity.ok(movements);
    }

    // Removed methods that require additional service methods not in interface
}