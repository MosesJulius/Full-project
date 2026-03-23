package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
public class SaleDto {
    private UUID id;
    private String saleNumber;
    private UUID customerId;
    private String customerName;
    private LocalDateTime saleDate;
    private LocalDateTime dueDate;
    private BigDecimal subtotal;
    private BigDecimal taxAmount;
    private BigDecimal discountAmount;
    private BigDecimal totalAmount;
    private BigDecimal amountPaid;
    private BigDecimal balance;
    private String status;
    private String paymentStatus;
    private String notes;
    private UUID userId;
    private String userName;
    private UUID branchId;
    private String branchName;
    private List<SaleItemDto> items;
}

