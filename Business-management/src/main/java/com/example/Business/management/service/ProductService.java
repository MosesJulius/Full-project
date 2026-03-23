package com.example.Business.management.service;

import com.example.Business.management.dto.ProductDto;
import com.example.Business.management.dto.CreateProductDto;
import com.example.Business.management.dto.UpdateProductDto;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public interface ProductService {
    ProductDto createProduct(CreateProductDto createProductDto);
    ProductDto getProductById(UUID id);
    ProductDto getProductBySku(String sku);
    List<ProductDto> getAllProducts();
    List<ProductDto> getProductsByCategory(UUID categoryId);
    List<ProductDto> searchProducts(String searchTerm);
    List<ProductDto> getLowStockProducts();
    ProductDto updateProduct(UUID id, UpdateProductDto updateProductDto);
    void deleteProduct(UUID id);
    void updateStock(UUID productId, BigDecimal quantity);
    BigDecimal getTotalInventoryValue();
    com.example.Business.management.model.Product getProductEntityById(UUID productId);
}