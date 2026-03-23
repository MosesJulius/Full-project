package com.example.Business.management.controller;

import com.example.Business.management.dto.BalanceSheetDto;
import com.example.Business.management.dto.CashFlowDto;
import com.example.Business.management.dto.ProfitLossDto;
import com.example.Business.management.service.FinancialReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class FinancialReportController {
    private final FinancialReportService financialReportService;

    @GetMapping("/profit-loss")
    public ResponseEntity<ProfitLossDto> getProfitLoss(@RequestParam LocalDate startDate,
                                                       @RequestParam LocalDate endDate) {
        ProfitLossDto report = financialReportService.getProfitLossReport(startDate, endDate);
        return ResponseEntity.ok(report);
    }

    @GetMapping("/balance-sheet")
    public ResponseEntity<BalanceSheetDto> getBalanceSheet(@RequestParam LocalDate date) {
        BalanceSheetDto report = financialReportService.getBalanceSheetReport(date);
        return ResponseEntity.ok(report);
    }

    @GetMapping("/cash-flow")
    public ResponseEntity<CashFlowDto> getCashFlow(@RequestParam LocalDate startDate,
                                                    @RequestParam LocalDate endDate) {
        CashFlowDto report = financialReportService.getCashFlowReport(startDate, endDate);
        return ResponseEntity.ok(report);
    }
}