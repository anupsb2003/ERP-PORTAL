package com.erp.backend.controller;

import java.security.Principal;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import com.erp.backend.dto.UserResponse;
import com.erp.backend.entity.User;
import com.erp.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentController {

    private final UserRepository userRepository;

    @GetMapping("/profile")
    public UserResponse getProfile(Principal principal) {

        User student = userRepository
                .findByEmail(principal.getName())
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student not found"
                    )
                );

        return new UserResponse(
            student.getId(),
            student.getFullName(),
            student.getEmail(),
            student.getRole().name()
        );
    }
}