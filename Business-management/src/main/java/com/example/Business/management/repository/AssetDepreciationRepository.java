package com.example.Business.management.repository;

import com.example.Business.management.model.AssetDepreciation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AssetDepreciationRepository extends JpaRepository<AssetDepreciation, UUID> {

    List<AssetDepreciation> findByAssetIdOrderByDepreciationDateAsc(UUID assetId);

    Optional<AssetDepreciation> findTopByAssetIdOrderByDepreciationDateDesc(UUID assetId);

    @Query("select coalesce(sum(d.depreciationAmount), 0) from AssetDepreciation d where d.asset.id = :assetId")
    BigDecimal sumDepreciationByAssetId(@Param("assetId") UUID assetId);
}

