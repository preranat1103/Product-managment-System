package com.example.productmanagment.exception;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor  // ✅ This is needed for the constructor
public class ErrorResponse {
    
    private String message;
    private String details;
    private LocalDateTime timestamp;
    private int status;
    private String error;
}