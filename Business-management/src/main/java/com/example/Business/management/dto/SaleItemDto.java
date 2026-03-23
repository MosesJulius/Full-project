package com.example.Business.management.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
public class SaleItemDto {
    private UUID productId;
    private BigDecimal quantity;
    private BigDecimal unitPrice;
    private BigDecimal discountPercentage;
    private BigDecimal taxPercentage;
}

