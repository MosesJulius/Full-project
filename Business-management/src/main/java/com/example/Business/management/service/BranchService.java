package com.example.Business.management.service;

import com.example.Business.management.model.Branch;

import java.util.UUID;

public interface BranchService {
    Branch getBranchEntityById(UUID branchId);
}

