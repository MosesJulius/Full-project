package com.example.Business.management.service;

import com.example.Business.management.dto.LoginRequest;
import com.example.Business.management.dto.AuthResponse;
import com.example.Business.management.dto.ChangePasswordRequest;

import java.util.UUID;

public interface AuthService {
    AuthResponse login(LoginRequest loginRequest);
    void changePassword(UUID userId, ChangePasswordRequest request);
    void logout(String token);
    void requestPasswordReset(String email);
    void resetPassword(String token, String newPassword);
}