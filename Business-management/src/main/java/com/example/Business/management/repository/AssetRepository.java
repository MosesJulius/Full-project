package com.example.Business.management.repository;

import com.example.Business.management.model.Asset;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface AssetRepository extends JpaRepository<Asset, UUID> {
    List<Asset> findByStatus(String status);
    boolean existsByAssetNumber(String assetNumber);
}

