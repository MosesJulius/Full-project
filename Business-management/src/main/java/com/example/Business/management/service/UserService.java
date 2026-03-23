package com.example.Business.management.service;

import com.example.Business.management.dto.CreateUserDto;
import com.example.Business.management.dto.UpdateUserDto;
import com.example.Business.management.dto.UserDto;
import com.example.Business.management.model.User;

import java.util.List;
import java.util.UUID;

public interface UserService {
    UserDto createUser(CreateUserDto createUserDto);
    UserDto getUserById(UUID id);
    List<UserDto> getAllUsers();
    List<UserDto> getUsersByRole(String roleName);
    List<UserDto> getUsersByBranch(UUID branchId);
    List<UserDto> getActiveUsers();
    UserDto updateUser(UUID id, UpdateUserDto updateUserDto);
    void deactivateUser(UUID id);
    User getUserEntityById(UUID id);
}

