package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.UUID;

@Data
public class ExpenseSummaryDto {
    private UUID categoryId;
    private String categoryName;
    private BigDecimal totalAmount;
    private Long count;

    // Constructor for JPQL query
    public ExpenseSummaryDto(UUID categoryId, String categoryName, BigDecimal totalAmount, Long count) {
        this.categoryId = categoryId;
        this.categoryName = categoryName;
        this.totalAmount = totalAmount;
        this.count = count;
    }
}
