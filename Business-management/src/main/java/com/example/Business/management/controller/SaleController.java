package com.example.Business.management.controller;

import com.example.Business.management.dto.CreateSaleDto;
import com.example.Business.management.dto.SaleDto;
import com.example.Business.management.service.SaleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/sales")
@RequiredArgsConstructor
public class SaleController {

    private final SaleService saleService;

    @PostMapping
    public ResponseEntity<SaleDto> createSale(@Valid @RequestBody CreateSaleDto createSaleDto,
                                              @AuthenticationPrincipal UUID userId) {
        SaleDto sale = saleService.createSale(createSaleDto, userId);
        return ResponseEntity.ok(sale);
    }

    @GetMapping
    public ResponseEntity<List<SaleDto>> getAllSales() {
        List<SaleDto> sales = saleService.getAllSales();
        return ResponseEntity.ok(sales);
    }

    @GetMapping("/{id}")
    public ResponseEntity<SaleDto> getSaleById(@PathVariable UUID id) {
        SaleDto sale = saleService.getSaleById(id);
        return ResponseEntity.ok(sale);
    }

    @GetMapping("/number/{saleNumber}")
    public ResponseEntity<SaleDto> getSaleByNumber(@PathVariable String saleNumber) {
        SaleDto sale = saleService.getSaleByNumber(saleNumber);
        return ResponseEntity.ok(sale);
    }

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<SaleDto>> getSalesByCustomer(@PathVariable UUID customerId) {
        List<SaleDto> sales = saleService.getSalesByCustomer(customerId);
        return ResponseEntity.ok(sales);
    }

    @GetMapping("/date-range")
    public ResponseEntity<List<SaleDto>> getSalesByDateRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        List<SaleDto> sales = saleService.getSalesByDateRange(startDate, endDate);
        return ResponseEntity.ok(sales);
    }

    @GetMapping("/summary")
    public ResponseEntity<SaleService.SalesSummaryDto> getSalesSummary(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        SaleService.SalesSummaryDto summary = saleService.getSalesSummary(startDate, endDate);
        return ResponseEntity.ok(summary);
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public ResponseEntity<SaleDto> updateSaleStatus(@PathVariable UUID id,
                                                    @RequestParam String status) {
        SaleDto sale = saleService.updateSaleStatus(id, status);
        return ResponseEntity.ok(sale);
    }

    @PostMapping("/{id}/payment")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public ResponseEntity<SaleDto> processPayment(@PathVariable UUID id,
                                                  @RequestParam BigDecimal amount,
                                                  @RequestParam String paymentMethod) {
        SaleDto sale = saleService.processPayment(id, amount, paymentMethod);
        return ResponseEntity.ok(sale);
    }

    @PostMapping("/{id}/cancel")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public ResponseEntity<Void> cancelSale(@PathVariable UUID id) {
        saleService.cancelSale(id);
        return ResponseEntity.noContent().build();
    }
}