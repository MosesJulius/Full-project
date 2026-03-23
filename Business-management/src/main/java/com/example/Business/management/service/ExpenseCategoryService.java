package com.example.Business.management.service;

import com.example.Business.management.model.ExpenseCategory;

import java.util.UUID;

public interface ExpenseCategoryService {
    ExpenseCategory getCategoryEntityById(UUID categoryId);
}

