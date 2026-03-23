package com.example.Business.management.service;

import com.example.Business.management.model.Product;
import com.example.Business.management.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class InventoryServiceImpl implements InventoryService {
    private final ProductService productService;
    private final ProductRepository productRepository;

    @Override
    @Transactional
    public void updateStock(UUID productId, BigDecimal quantity, String movementType, UUID referenceId, UUID userId) {
        Product product = productService.getProductEntityById(productId);
        
        BigDecimal newStock = product.getCurrentStock().add(quantity);
        if (newStock.compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Insufficient stock for product: " + product.getName());
        }
        
        product.setCurrentStock(newStock);
        productRepository.save(product);
    }
}
