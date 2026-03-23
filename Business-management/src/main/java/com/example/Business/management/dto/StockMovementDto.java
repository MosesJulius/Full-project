package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class StockMovementDto {
    private UUID id;
    private UUID productId;
    private String productName;
    private String movementType; // purchase, sale, adjustment, return
    private BigDecimal quantity;
    private BigDecimal previousStock;
    private BigDecimal newStock;
    private LocalDateTime movementDate;
    private String referenceType; // sale, purchase, adjustment
    private UUID referenceId;
    private UUID userId;
    private String userName;
    private String notes;
}

