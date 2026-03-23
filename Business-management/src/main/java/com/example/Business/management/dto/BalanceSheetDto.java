package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
public class BalanceSheetDto {
    private LocalDate date;
    private BigDecimal totalAssets;
    private BigDecimal totalLiabilities;
    private BigDecimal totalEquity;
    private List<AssetItemDto> assets;
    private List<LiabilityItemDto> liabilities;
}

@Data
class AssetItemDto {
    private String category;
    private BigDecimal amount;
}

@Data
class LiabilityItemDto {
    private String category;
    private BigDecimal amount;
}

@Data
class RevenueItemDto {
    private String category;
    private BigDecimal amount;
}

@Data
class ExpenseItemDto {
    private String category;
    private BigDecimal amount;
}

