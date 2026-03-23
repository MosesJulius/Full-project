package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.UUID;

@Data
public class PurchaseOrderItemDto {
    private UUID id;
    private UUID productId;
    private String productName;
    private String productSku;
    private BigDecimal quantity;
    private BigDecimal receivedQuantity;
    private BigDecimal unitCost;
    private BigDecimal totalCost;
}

