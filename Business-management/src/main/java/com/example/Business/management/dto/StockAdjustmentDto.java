package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.UUID;

@Data
public class StockAdjustmentDto {
    private UUID productId;
    private BigDecimal quantity;
    private String reason;
    private String notes;
}

