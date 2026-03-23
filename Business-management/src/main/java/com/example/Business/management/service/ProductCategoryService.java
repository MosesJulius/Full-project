package com.example.Business.management.service;

import com.example.Business.management.model.ProductCategory;

import java.util.UUID;

public interface ProductCategoryService {
    ProductCategory getCategoryEntityById(UUID categoryId);
}

