package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.UUID;

@Data
public class PurchaseItemDto {
    private UUID productId;
    private BigDecimal quantity;
    private BigDecimal unitCost;
}

