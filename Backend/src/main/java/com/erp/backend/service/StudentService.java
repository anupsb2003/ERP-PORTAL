package com.erp.backend.service;

import java.util.List;
import java.util.Locale;
import java.nio.charset.StandardCharsets;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.erp.backend.dto.CreateStudentRequest;
import com.erp.backend.dto.UpdateStudentRequest;
import com.erp.backend.dto.UserResponse;

import com.erp.backend.entity.Role;
import com.erp.backend.entity.User;

import com.erp.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;


    // Get all students

    public List<UserResponse> getAllStudents() {

        return userRepository.findByRole(Role.STUDENT)
                .stream()
                .map(this::toResponse)
                .toList();
    }


    // Get student by ID

    public UserResponse getStudentById(Long id) {

        User student = findStudent(id);

        return toResponse(student);
    }


    // Add new student

    @Transactional
    public UserResponse addStudent(
            CreateStudentRequest request) {

        String email = normalizeEmail(request.email());

        if (userRepository.existsByEmail(email)) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Email is already registered"
            );
        }

        if (request.password()
                .getBytes(StandardCharsets.UTF_8)
                .length > 72) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Password exceeds 72 bytes"
            );
        }

        User student = User.builder()
                .fullName(request.fullName().trim())
                .email(email)
                .password(
                    passwordEncoder.encode(
                        request.password()
                    )
                )
                .role(Role.STUDENT)
                .build();

        User savedStudent =
                userRepository.save(student);

        return toResponse(savedStudent);
    }


    // Update existing student

    @Transactional
    public UserResponse updateStudent(
            Long id,
            UpdateStudentRequest request) {

        User student = findStudent(id);

        String email = normalizeEmail(request.email());

        if (userRepository.existsByEmailAndIdNot(
                email, id)) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Email is already used by another account"
            );
        }

        student.setFullName(
            request.fullName().trim()
        );

        student.setEmail(email);

        User updatedStudent =
                userRepository.save(student);

        return toResponse(updatedStudent);
    }


    // Find only STUDENT accounts

    private User findStudent(Long id) {

        return userRepository
                .findByIdAndRole(id, Role.STUDENT)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student not found"
                    )
                );
    }


    // Normalize email

    private String normalizeEmail(String email) {

        return email.trim()
                .toLowerCase(Locale.ROOT);
    }


    // Convert User entity into response DTO

    private UserResponse toResponse(User student) {

        return new UserResponse(
            student.getId(),
            student.getFullName(),
            student.getEmail(),
            student.getRole().name()
        );
    }
}