package com.erp.backend.controller;

import com.erp.backend.dto.*;
import com.erp.backend.service.AuthService;
import com.erp.backend.repository.UserRepository;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    private final UserRepository userRepository;

    // Signup API

    @PostMapping("/signup")
    public ResponseEntity<?> signup(
            @Valid @RequestBody SignupRequest request) {

        String message = authService.signup(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(Map.of("message", message));
    }

    // Login API

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest request) {

        return ResponseEntity.ok(
            authService.login(request)
        );
    }

    // Get Logged-in User

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(
            Principal principal) {

        return userRepository
                .findByEmail(principal.getName())

                .map(user -> ResponseEntity.ok(
                    Map.of(
                        "id", user.getId(),
                        "fullName", user.getFullName(),
                        "email", user.getEmail(),
                        "role", user.getRole()
                    )
                ))

                .orElseGet(() ->
                    ResponseEntity.notFound().build()
                );
    }
}