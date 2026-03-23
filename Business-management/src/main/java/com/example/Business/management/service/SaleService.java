package com.example.Business.management.service;

import com.example.Business.management.dto.SaleDto;
import com.example.Business.management.dto.CreateSaleDto;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface SaleService {
    SaleDto createSale(CreateSaleDto createSaleDto, UUID userId);
    SaleDto getSaleById(UUID id);
    SaleDto getSaleByNumber(String saleNumber);
    List<SaleDto> getAllSales();
    List<SaleDto> getSalesByCustomer(UUID customerId);
    List<SaleDto> getSalesByDateRange(LocalDateTime startDate, LocalDateTime endDate);
    SaleDto updateSaleStatus(UUID id, String status);
    SaleDto processPayment(UUID saleId, BigDecimal amount, String paymentMethod);
    void cancelSale(UUID id);
    SalesSummaryDto getSalesSummary(LocalDateTime startDate, LocalDateTime endDate);

    @Data
    class SalesSummaryDto {
        private BigDecimal totalSales;
        private Long totalTransactions;
        private BigDecimal averageSale;
        private BigDecimal totalTax;
    }
}