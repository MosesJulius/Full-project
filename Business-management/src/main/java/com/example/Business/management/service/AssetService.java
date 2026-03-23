package com.example.Business.management.service;

import com.example.Business.management.dto.AssetDepreciationDto;
import com.example.Business.management.dto.AssetDto;
import com.example.Business.management.dto.CreateAssetDto;
import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.model.Asset;
import com.example.Business.management.model.AssetDepreciation;
import com.example.Business.management.repository.AssetDepreciationRepository;
import com.example.Business.management.repository.AssetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.NonNull;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AssetService {

    private final AssetRepository assetRepository;
    private final AssetDepreciationRepository depreciationRepository;

    @Transactional
    public AssetDto createAsset(CreateAssetDto dto) {
        Asset asset = new Asset();
        asset.setAssetNumber(generateAssetNumber());
        asset.setName(dto.getName());
        asset.setCategory(dto.getCategory());
        asset.setPurchaseDate(dto.getPurchaseDate());
        asset.setPurchaseCost(dto.getPurchaseCost());
        asset.setCurrentValue(dto.getPurchaseCost());
        asset.setSalvageValue(dto.getSalvageValue());
        asset.setUsefulLifeYears(dto.getUsefulLifeYears());
        asset.setDepreciationMethod(dto.getDepreciationMethod());
        asset.setLocation(dto.getLocation());
        asset.setStatus("active");

        Asset saved = assetRepository.save(asset);
        return convertToDto(saved);
    }

    public List<AssetDto> getAllAssets() {
        return assetRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public AssetDto getAsset(@NonNull UUID assetId) {
        Asset asset = assetRepository.findById(assetId)
                .orElseThrow(() -> new ResourceNotFoundException("Asset not found with id: " + assetId));
        return convertToDto(asset);
    }

    public List<AssetDepreciationDto> getAssetDepreciation(@NonNull UUID assetId) {
        if (!assetRepository.existsById(assetId)) {
            throw new ResourceNotFoundException("Asset not found with id: " + assetId);
        }

        return depreciationRepository.findByAssetIdOrderByDepreciationDateAsc(assetId)
                .stream()
                .map(this::convertDepreciationToDto)
                .collect(Collectors.toList());
    }

    @Scheduled(cron = "0 0 1 * * ?")
    @Transactional
    public void calculateMonthlyDepreciation() {
        LocalDate today = LocalDate.now().withDayOfMonth(1);
        List<Asset> activeAssets = assetRepository.findByStatus("active");

        for (Asset asset : activeAssets) {
            if (shouldDepreciate(asset, today)) {
                BigDecimal depreciationAmount = calculateDepreciation(asset);

                AssetDepreciation depreciation = new AssetDepreciation();
                depreciation.setAsset(asset);
                depreciation.setDepreciationDate(today);
                depreciation.setDepreciationAmount(depreciationAmount);

                BigDecimal accumulated = getAccumulatedDepreciation(asset.getId());
                BigDecimal newAccumulated = accumulated.add(depreciationAmount);
                depreciation.setAccumulatedDepreciation(newAccumulated);

                BigDecimal bookValue = asset.getPurchaseCost()
                        .subtract(newAccumulated)
                        .max(asset.getSalvageValue());
                depreciation.setCurrentBookValue(bookValue);

                depreciationRepository.save(depreciation);

                asset.setCurrentValue(bookValue);
                assetRepository.save(asset);
            }
        }
    }

    private boolean shouldDepreciate(Asset asset, LocalDate depreciationDate) {
        if (!"active".equalsIgnoreCase(asset.getStatus())) {
            return false;
        }
        if (asset.getPurchaseDate() == null || asset.getUsefulLifeYears() == null) {
            return false;
        }
        BigDecimal currentValue = defaultZero(asset.getCurrentValue());
        BigDecimal salvageValue = defaultZero(asset.getSalvageValue());
        if (currentValue.compareTo(salvageValue) <= 0) {
            return false;
        }

        LocalDate startMonth = asset.getPurchaseDate().withDayOfMonth(1);
        if (depreciationDate.isBefore(startMonth)) {
            return false;
        }

        return depreciationRepository.findTopByAssetIdOrderByDepreciationDateDesc(asset.getId())
                .map(last -> last.getDepreciationDate().isBefore(depreciationDate))
                .orElse(true);
    }

    private BigDecimal calculateDepreciation(Asset asset) {
        if (asset.getUsefulLifeYears() == null || asset.getUsefulLifeYears() <= 0) {
            return BigDecimal.ZERO;
        }

        BigDecimal purchaseCost = defaultZero(asset.getPurchaseCost());
        BigDecimal salvageValue = defaultZero(asset.getSalvageValue());
        BigDecimal depreciableAmount = purchaseCost.subtract(salvageValue);
        if ("reducing_balance".equalsIgnoreCase(asset.getDepreciationMethod())) {
            BigDecimal currentValue = defaultZero(asset.getCurrentValue());
            BigDecimal base = salvageValue.compareTo(BigDecimal.ZERO) > 0 && purchaseCost.compareTo(BigDecimal.ZERO) > 0
                    ? salvageValue.divide(purchaseCost, 10, RoundingMode.HALF_UP)
                    : BigDecimal.ZERO;
            BigDecimal exponent = BigDecimal.valueOf(1.0 / (asset.getUsefulLifeYears() * 12));
            double rateValue = 1 - Math.pow(base.doubleValue(), exponent.doubleValue());
            BigDecimal rate = BigDecimal.valueOf(rateValue);
            return currentValue.multiply(rate).setScale(2, RoundingMode.HALF_UP);
        }

        return depreciableAmount
                .divide(BigDecimal.valueOf(asset.getUsefulLifeYears() * 12L), 2, RoundingMode.HALF_UP);
    }

    private BigDecimal getAccumulatedDepreciation(@NonNull UUID assetId) {
        BigDecimal sum = depreciationRepository.sumDepreciationByAssetId(assetId);
        return sum != null ? sum : BigDecimal.ZERO;
    }

    private String generateAssetNumber() {
        String timestamp = String.valueOf(System.currentTimeMillis());
        return "AST-" + timestamp.substring(timestamp.length() - 6);
    }

    private AssetDto convertToDto(Asset asset) {
        AssetDto dto = new AssetDto();
        dto.setId(asset.getId());
        dto.setAssetNumber(asset.getAssetNumber());
        dto.setName(asset.getName());
        dto.setCategory(asset.getCategory());
        dto.setPurchaseDate(asset.getPurchaseDate());
        dto.setPurchaseCost(asset.getPurchaseCost());
        dto.setCurrentValue(asset.getCurrentValue());
        dto.setSalvageValue(asset.getSalvageValue());
        dto.setUsefulLifeYears(asset.getUsefulLifeYears());
        dto.setDepreciationMethod(asset.getDepreciationMethod());
        dto.setLocation(asset.getLocation());
        dto.setStatus(asset.getStatus());
        dto.setCreatedAt(asset.getCreatedAt() != null ? asset.getCreatedAt() : LocalDateTime.now());
        return dto;
    }

    private AssetDepreciationDto convertDepreciationToDto(AssetDepreciation depreciation) {
        AssetDepreciationDto dto = new AssetDepreciationDto();
        dto.setDepreciationDate(depreciation.getDepreciationDate());
        dto.setDepreciationAmount(depreciation.getDepreciationAmount());
        dto.setAccumulatedDepreciation(depreciation.getAccumulatedDepreciation());
        dto.setCurrentBookValue(depreciation.getCurrentBookValue());
        return dto;
    }

    private BigDecimal defaultZero(BigDecimal value) {
        return value != null ? value : BigDecimal.ZERO;
    }
}
