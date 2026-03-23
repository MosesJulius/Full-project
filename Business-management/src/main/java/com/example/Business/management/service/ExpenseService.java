package com.example.Business.management.service;

import com.example.Business.management.dto.CreateExpenseDto;
import com.example.Business.management.dto.ExpenseDto;
import com.example.Business.management.dto.ExpenseSummaryDto;
import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.model.Expense;
import com.example.Business.management.model.ExpenseCategory;
import com.example.Business.management.model.User;
import com.example.Business.management.repository.ExpenseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ExpenseService {
    private final ExpenseRepository expenseRepository;
    private final ExpenseCategoryService categoryService;
    private final UserService userService;

    public ExpenseDto createExpense(CreateExpenseDto dto, UUID userId) {
        ExpenseCategory category = categoryService.getCategoryEntityById(dto.getCategoryId());
        User user = userService.getUserEntityById(userId);

        Expense expense = new Expense();
        expense.setExpenseNumber(generateExpenseNumber());
        expense.setExpenseDate(dto.getExpenseDate());
        expense.setCategory(category);
        expense.setAmount(dto.getAmount());
        expense.setTaxAmount(dto.getTaxAmount());
        expense.setTotalAmount(dto.getAmount().add(dto.getTaxAmount()));
        expense.setDescription(dto.getDescription());
        expense.setPaymentMethod(dto.getPaymentMethod());
        expense.setReferenceNumber(dto.getReferenceNumber());
        expense.setStatus("pending");
        expense.setUser(user);

        return convertToDto(expenseRepository.save(expense));
    }

    public List<ExpenseDto> getAllExpenses() {
        return expenseRepository.findAll().stream()
                .map(this::convertToDto)
                .toList();
    }

    public ExpenseDto getExpenseById(@NonNull UUID id) {
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found"));
        return convertToDto(expense);
    }

    public ExpenseDto approveExpense(@NonNull UUID expenseId, @NonNull UUID approverId) {
        Expense expense = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found"));
        User approver = userService.getUserEntityById(approverId);

        expense.setStatus("approved");
        expense.setApprovedBy(approver);

        return convertToDto(expenseRepository.save(expense));
    }

    public List<ExpenseSummaryDto> getExpenseSummary(LocalDate startDate, LocalDate endDate) {
        return expenseRepository.getExpenseSummaryByCategory(startDate, endDate);
    }

    private String generateExpenseNumber() {
        String timestamp = String.valueOf(System.currentTimeMillis());
        return "EXP-" + timestamp.substring(timestamp.length() - 8);
    }

    private ExpenseDto convertToDto(Expense expense) {
        ExpenseDto dto = new ExpenseDto();
        dto.setId(expense.getId());
        dto.setExpenseNumber(expense.getExpenseNumber());
        dto.setExpenseDate(expense.getExpenseDate());
        if (expense.getCategory() != null) {
            dto.setCategoryId(expense.getCategory().getId());
            dto.setCategoryName(expense.getCategory().getName());
        }
        dto.setAmount(expense.getAmount());
        dto.setTaxAmount(expense.getTaxAmount());
        dto.setTotalAmount(expense.getTotalAmount());
        dto.setDescription(expense.getDescription());
        dto.setPaymentMethod(expense.getPaymentMethod());
        dto.setReferenceNumber(expense.getReferenceNumber());
        dto.setStatus(expense.getStatus());
        if (expense.getUser() != null) {
            dto.setUserId(expense.getUser().getId());
            dto.setUserName(expense.getUser().getFirstName() + " " + expense.getUser().getLastName());
        }
        if (expense.getApprovedBy() != null) {
            dto.setApprovedById(expense.getApprovedBy().getId());
            dto.setApprovedByName(expense.getApprovedBy().getFirstName() + " " + expense.getApprovedBy().getLastName());
        }
        return dto;
    }
}