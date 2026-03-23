package com.example.Business.management.service;

import com.example.Business.management.dto.StockMovementDto;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface StockMovementService {
    void recordStockMovement(UUID productId, UUID warehouseId, String movementType,
                             Double quantity, String referenceType, UUID referenceId,
                             String notes, UUID userId);
    List<StockMovementDto> getStockMovementsByProduct(UUID productId);
    List<StockMovementDto> getStockMovementsByWarehouse(UUID warehouseId);
    List<StockMovementDto> getStockMovementsByDateRange(LocalDateTime startDate, LocalDateTime endDate);
    StockMovementDto getStockMovementById(UUID id);

    @Data
    class StockSummaryDto {
        private UUID productId;
        private String productName;
        private String sku;
        private Double currentStock;
        private Double minStockLevel;
        private Double maxStockLevel;
        private Double totalValue;
        private Boolean isLowStock;
    }
}