package com.erp.backend.dto;

import com.erp.backend.entity.Role;

public record AuthResponse(
    String message,
    String token,
    Long id,
    String fullName,
    String email,
    Role role
) {}