package com.example.Business.management.repository;

import com.example.Business.management.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ProductRepository extends JpaRepository<Product, UUID> {

    Optional<Product> findBySku(String sku);
    Optional<Product> findByBarcode(String barcode);
    Boolean existsBySku(String sku);

    List<Product> findByCategoryId(UUID categoryId);
    List<Product> findByIsActiveTrue();

    @Query("SELECT p FROM Product p WHERE p.currentStock <= p.minStockLevel AND p.isActive = true")
    List<Product> findLowStockProducts();

    @Query("SELECT p FROM Product p WHERE LOWER(p.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR LOWER(p.sku) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    List<Product> searchProducts(@Param("searchTerm") String searchTerm);

    @Query("SELECT SUM(p.currentStock * p.costPrice) FROM Product p")
    BigDecimal getTotalInventoryValue();
}