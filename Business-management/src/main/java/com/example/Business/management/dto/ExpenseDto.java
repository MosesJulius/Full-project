package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Data
public class ExpenseDto {
    private UUID id;
    private String expenseNumber;
    private LocalDate expenseDate;
    private UUID categoryId;
    private String categoryName;
    private BigDecimal amount;
    private BigDecimal taxAmount;
    private BigDecimal totalAmount;
    private String description;
    private String paymentMethod;
    private String referenceNumber;
    private String status;
    private UUID userId;
    private String userName;
    private UUID approvedById;
    private String approvedByName;
}

