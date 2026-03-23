package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
public class CashFlowDto {
    private LocalDate startDate;
    private LocalDate endDate;
    private BigDecimal openingBalance;
    private BigDecimal closingBalance;
    private BigDecimal operatingCashFlow;
    private BigDecimal investingCashFlow;
    private BigDecimal financingCashFlow;
    private List<CashFlowItemDto> items;
}

@Data
class CashFlowItemDto {
    private String category;
    private BigDecimal amount;
    private String type; // operating, investing, financing
}

