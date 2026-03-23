package com.example.Business.management.service;

import com.example.Business.management.dto.ProductDto;
import com.example.Business.management.dto.UpdateProductDto;
import com.example.Business.management.model.Product;
import com.example.Business.management.model.ProductCategory;
import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.repository.ProductRepository;
import com.example.Business.management.dto.CreateProductDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Objects;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final ProductCategoryService productCategoryService;

    @Override
    @Transactional
    public ProductDto createProduct(CreateProductDto createProductDto) {
        // Check if SKU already exists
        if (productRepository.existsBySku(createProductDto.getSku())) {
            throw new IllegalArgumentException("Product with SKU " + createProductDto.getSku() + " already exists");
        }

        Product product = new Product();
        product.setSku(createProductDto.getSku());
        product.setName(createProductDto.getName());
        product.setDescription(createProductDto.getDescription());

        if (createProductDto.getCategoryId() != null) {
            ProductCategory category = productCategoryService.getCategoryEntityById(createProductDto.getCategoryId());
            product.setCategory(category);
        }

        product.setCostPrice(createProductDto.getCostPrice());
        product.setSellingPrice(createProductDto.getSellingPrice());
        product.setMinStockLevel(createProductDto.getMinStockLevel());
        product.setMaxStockLevel(createProductDto.getMaxStockLevel());
        product.setBarcode(createProductDto.getBarcode());
        product.setCurrentStock(BigDecimal.ZERO);

        Product savedProduct = productRepository.save(product);
        return convertToDto(savedProduct);
    }

    @Override
    public ProductDto getProductById(UUID id) {
        Objects.requireNonNull(id, "Product ID cannot be null");
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return convertToDto(product);
    }

    @Override
    public ProductDto getProductBySku(String sku) {
        Product product = productRepository.findBySku(sku)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with SKU: " + sku));
        return convertToDto(product);
    }

    @Override
    public List<ProductDto> getAllProducts() {
        return productRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductDto> getProductsByCategory(UUID categoryId) {
        Objects.requireNonNull(categoryId, "Category ID cannot be null");
        return productRepository.findByCategoryId(categoryId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductDto> searchProducts(String searchTerm) {
        return productRepository.searchProducts(searchTerm).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductDto> getLowStockProducts() {
        return productRepository.findLowStockProducts().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ProductDto updateProduct(UUID id, UpdateProductDto updateProductDto) {
        Objects.requireNonNull(id, "Product ID cannot be null");
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        product.setName(updateProductDto.getName());
        product.setDescription(updateProductDto.getDescription());

        if (updateProductDto.getCategoryId() != null) {
            ProductCategory category = productCategoryService.getCategoryEntityById(updateProductDto.getCategoryId());
            product.setCategory(category);
        }

        product.setCostPrice(updateProductDto.getCostPrice());
        product.setSellingPrice(updateProductDto.getSellingPrice());
        product.setMinStockLevel(updateProductDto.getMinStockLevel());
        product.setMaxStockLevel(updateProductDto.getMaxStockLevel());
        product.setBarcode(updateProductDto.getBarcode());
        product.setIsActive(updateProductDto.getIsActive());

        Product updatedProduct = productRepository.save(product);
        return convertToDto(updatedProduct);
    }

    @Override
    @Transactional
    public void deleteProduct(UUID id) {
        Objects.requireNonNull(id, "Product ID cannot be null");
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        product.setIsActive(false);
        productRepository.save(product);
    }

    @Override
    @Transactional
    public void updateStock(UUID productId, BigDecimal quantity) {
        Objects.requireNonNull(productId, "Product ID cannot be null");
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + productId));

        BigDecimal newStock = product.getCurrentStock().add(quantity);
        if (newStock.compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Insufficient stock for product: " + product.getName());
        }

        product.setCurrentStock(newStock);
        productRepository.save(product);
    }

    @Override
    public BigDecimal getTotalInventoryValue() {
        return productRepository.getTotalInventoryValue();
    }

    @Override
    public Product getProductEntityById(UUID productId) {
        Objects.requireNonNull(productId, "Product ID cannot be null");
        return productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + productId));
    }

    private ProductDto convertToDto(Product product) {
        ProductDto dto = new ProductDto();
        dto.setId(product.getId());
        dto.setSku(product.getSku());
        dto.setName(product.getName());
        dto.setDescription(product.getDescription());

        if (product.getCategory() != null) {
            dto.setCategoryId(product.getCategory().getId());
            dto.setCategoryName(product.getCategory().getName());
        }

        dto.setCostPrice(product.getCostPrice());
        dto.setSellingPrice(product.getSellingPrice());
        dto.setCurrentStock(product.getCurrentStock());
        dto.setMinStockLevel(product.getMinStockLevel());
        dto.setMaxStockLevel(product.getMaxStockLevel());
        dto.setBarcode(product.getBarcode());
        dto.setIsActive(product.getIsActive());

        return dto;
    }
}