package com.taskmanager.dto;

public record AuthResponse(String token, UserInfo user) {
    public record UserInfo(Long id, String fullName, String email, String role) {
    }
}
