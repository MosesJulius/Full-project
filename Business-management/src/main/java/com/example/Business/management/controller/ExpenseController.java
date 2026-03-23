package com.example.Business.management.controller;

import com.example.Business.management.dto.CreateExpenseDto;
import com.example.Business.management.dto.ExpenseDto;
import com.example.Business.management.dto.ExpenseSummaryDto;
import com.example.Business.management.service.ExpenseService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
public class ExpenseController {
    private final ExpenseService expenseService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'ACCOUNTANT')")
    public ExpenseDto createExpense(@RequestBody CreateExpenseDto dto,
                                    @AuthenticationPrincipal UUID userId) {
        return expenseService.createExpense(dto, userId);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'ACCOUNTANT')")
    public List<ExpenseDto> getAllExpenses() {
        return expenseService.getAllExpenses();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ACCOUNTANT')")
    public ExpenseDto getExpenseById(@PathVariable UUID id) {
        return expenseService.getExpenseById(id);
    }

    @PostMapping("/{id}/approve")
    @PreAuthorize("hasAnyRole('ADMIN', 'ACCOUNTANT')")
    public ExpenseDto approveExpense(@PathVariable UUID id,
                                     @AuthenticationPrincipal UUID userId) {
        return expenseService.approveExpense(id, userId);
    }

    @GetMapping("/summary")
    @PreAuthorize("hasAnyRole('ADMIN', 'ACCOUNTANT')")
    public List<ExpenseSummaryDto> getExpenseSummary(@RequestParam LocalDate startDate,
                                                     @RequestParam LocalDate endDate) {
        return expenseService.getExpenseSummary(startDate, endDate);
    }
}