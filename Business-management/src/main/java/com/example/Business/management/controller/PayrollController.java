package com.example.Business.management.controller;

import com.example.Business.management.dto.PayrollDto;
import com.example.Business.management.service.PayrollService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/payroll")
@RequiredArgsConstructor
public class PayrollController {
    private final PayrollService payrollService;

    @PostMapping("/periods/{periodId}/process")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'ACCOUNTANT')")
    public ResponseEntity<PayrollDto> processPayroll(@PathVariable UUID periodId) {
        PayrollDto result = payrollService.processPayrollPeriod(periodId);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/periods/{periodId}/approve")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'ACCOUNTANT')")
    public ResponseEntity<PayrollDto> approvePayroll(@PathVariable UUID periodId,
                                                     @AuthenticationPrincipal UUID userId) {
        PayrollDto result = payrollService.approvePayrollPeriod(periodId, userId);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/periods/{periodId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'ACCOUNTANT')")
    public ResponseEntity<PayrollDto> getPayroll(@PathVariable UUID periodId) {
        PayrollDto result = payrollService.getPayrollPeriod(periodId);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/periods")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'ACCOUNTANT')")
    public ResponseEntity<List<PayrollDto>> getAllPeriods() {
        List<PayrollDto> periods = payrollService.getAllPayrollPeriods();
        return ResponseEntity.ok(periods);
    }
}