package com.example.Business.management.controller;

import com.example.Business.management.dto.AssetDepreciationDto;
import com.example.Business.management.dto.AssetDto;
import com.example.Business.management.dto.CreateAssetDto;
import com.example.Business.management.service.AssetService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/assets")
@RequiredArgsConstructor
public class AssetController {

    private final AssetService assetService;

    @PostMapping
    public AssetDto createAsset(@Valid @RequestBody CreateAssetDto dto) {
        return assetService.createAsset(dto);
    }

    @GetMapping
    public List<AssetDto> getAllAssets() {
        return assetService.getAllAssets();
    }

    @GetMapping("/{assetId}")
    public AssetDto getAsset(@PathVariable UUID assetId) {
        return assetService.getAsset(assetId);
    }

    @GetMapping("/depreciation/{assetId}")
    public List<AssetDepreciationDto> getAssetDepreciation(@PathVariable UUID assetId) {
        return assetService.getAssetDepreciation(assetId);
    }
}
