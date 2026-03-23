package com.example.Business.management.service;

import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.model.ExpenseCategory;
import com.example.Business.management.repository.ExpenseCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ExpenseCategoryServiceImpl implements ExpenseCategoryService {
    private final ExpenseCategoryRepository categoryRepository;

    @Override
    public ExpenseCategory getCategoryEntityById(UUID categoryId) {
        Objects.requireNonNull(categoryId, "Category ID cannot be null");
        return categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Expense category not found with id: " + categoryId));
    }
}

