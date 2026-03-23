package com.example.Business.management.service;

import com.example.Business.management.dto.AuthResponse;
import com.example.Business.management.dto.ChangePasswordRequest;
import com.example.Business.management.dto.LoginRequest;
import com.example.Business.management.model.User;
import com.example.Business.management.exception.UnauthorizedException;
import com.example.Business.management.repository.UserRepository;
import com.example.Business.management.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Objects;
import java.util.UUID;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;

import com.example.Business.management.repository.PasswordResetTokenRepository;
import com.example.Business.management.model.PasswordResetToken;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JavaMailSender mailSender;
    private final PasswordResetTokenRepository tokenRepository;

    @Override
    @Transactional
    public AuthResponse login(LoginRequest loginRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword())
            );

            SecurityContextHolder.getContext().setAuthentication(authentication);

            User user = userRepository.findByEmail(loginRequest.getEmail())
                    .orElseThrow(() -> new UnauthorizedException("Invalid credentials"));

            // Update last login
            user.setLastLogin(LocalDateTime.now());
            userRepository.save(user);

            String jwt = jwtUtil.generateToken((org.springframework.security.core.userdetails.User) authentication.getPrincipal());

            return new AuthResponse(
                    jwt,
                    user.getId(),
                    user.getEmail(),
                    user.getRole().getName(),
                    user.getFirstName(),
                    user.getLastName()
            );

        } catch (Exception e) {
            throw new UnauthorizedException("Invalid email or password");
        }
    }

    @Override
    @Transactional
    public void requestPasswordReset(String email) {
        Objects.requireNonNull(email, "Email cannot be null");
        User user = userRepository.findByEmail(email).orElseThrow(() -> new IllegalArgumentException("No user with that email"));

        // Create token
        String token = UUID.randomUUID().toString();
        PasswordResetToken resetToken = new PasswordResetToken();
        resetToken.setToken(token);
        resetToken.setUser(user);
        resetToken.setExpiresAt(LocalDateTime.now().plusHours(1));
        tokenRepository.save(resetToken);

        // Send email
        try {
                String resetLink = "http://localhost:3000/reset-password?token=" + token;
                // Log the reset link for local development / debugging
                log.info("Password reset link for {}: {}", user.getEmail(), resetLink);

                SimpleMailMessage message = new SimpleMailMessage();
                message.setTo(user.getEmail());
                message.setSubject("Password reset request");
                message.setText("You requested a password reset. Use the following link to reset your password:\n" + resetLink + "\nThis link expires in 1 hour.");
                mailSender.send(message);
        } catch (Exception ex) {
            log.error("Failed to send password reset email", ex);
                // Also log the link so developers can use it in local/dev environments
                try {
                    String resetLink = "http://localhost:3000/reset-password?token=" + token;
                    log.info("(Fallback) Password reset link for {}: {}", user.getEmail(), resetLink);
                } catch (Exception logEx) {
                    log.warn("Unable to log reset link", logEx);
                }
                // Not failing the request; token exists and can be used if email delivery works later
        }
    }

    @Override
    @Transactional
    public void resetPassword(String token, String newPassword) {
        Objects.requireNonNull(token, "Token cannot be null");
        Objects.requireNonNull(newPassword, "New password cannot be null");

        PasswordResetToken resetToken = tokenRepository.findByToken(token)
                .orElseThrow(() -> new IllegalArgumentException("Invalid or expired token"));

        if (resetToken.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new IllegalArgumentException("Token has expired");
        }

        User user = resetToken.getUser();
        user.setPasswordHash(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        // Delete token
        tokenRepository.delete(resetToken);
    }

    @Override
    @Transactional
    public void changePassword(UUID userId, ChangePasswordRequest request) {
        Objects.requireNonNull(userId, "User ID cannot be null");
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UnauthorizedException("User not found"));

        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPasswordHash())) {
            throw new UnauthorizedException("Current password is incorrect");
        }

        user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    @Override
    public void logout(String token) {
        // In a stateless JWT setup, we typically don't do much on logout
        // The token will expire naturally. For immediate invalidation, you'd need a blacklist.
    }
}