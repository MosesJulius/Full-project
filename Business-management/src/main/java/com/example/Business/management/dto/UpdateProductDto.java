package com.example.Business.management.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
public class UpdateProductDto {
    private String name;
    private String description;
    private UUID categoryId;
    private BigDecimal costPrice;
    private BigDecimal sellingPrice;
    private BigDecimal minStockLevel;
    private BigDecimal maxStockLevel;
    private String barcode;
    private Boolean isActive;
}

