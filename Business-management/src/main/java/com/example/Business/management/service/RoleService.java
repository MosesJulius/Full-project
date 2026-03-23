package com.example.Business.management.service;

import com.example.Business.management.model.Role;

import java.util.UUID;

public interface RoleService {
    Role getRoleEntityById(UUID roleId);
    Role getRoleEntityByName(String roleName);
}

