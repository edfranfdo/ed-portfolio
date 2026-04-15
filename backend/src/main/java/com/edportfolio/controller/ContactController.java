package com.edportfolio.controller;

import com.edportfolio.model.ContactMessage;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ContactController {

    @PostMapping("/contact")
    public ResponseEntity<Map<String, String>> submitContact(@Valid @RequestBody ContactMessage message) {
        System.out.println("Contact received from: " + message.getName() + " <" + message.getEmail() + ">");
        System.out.println("Message: " + message.getMessage());

        return ResponseEntity.ok(Map.of(
            "status", "success",
            "message", "Thank you " + message.getName() + ", your message has been received!"
        ));
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP"));
    }
}
