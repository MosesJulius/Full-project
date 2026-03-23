package com.example.Business.management.service;

import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.model.ProductCategory;
import com.example.Business.management.repository.ProductCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProductCategoryServiceImpl implements ProductCategoryService {
    private final ProductCategoryRepository categoryRepository;

    @Override
    public ProductCategory getCategoryEntityById(UUID categoryId) {
        return categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Product category not found with id: " + categoryId));
    }
}

