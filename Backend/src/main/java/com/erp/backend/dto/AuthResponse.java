package com.erp.backend.dto;

public record AuthResponse(

    String message,
    String token,
    Long id,
    String fullName,
    String email,
    String role

) {}