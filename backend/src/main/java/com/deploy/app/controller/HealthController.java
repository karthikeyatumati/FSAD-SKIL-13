package com.deploy.app.controller;

import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.time.LocalDateTime;

@RestController
@CrossOrigin(origins = "*")
public class HealthController {

    @GetMapping("/api/health")
    public Map<String, String> health() {
        return Map.of(
            "status",    "UP",
            "app",       "FSAD-Skill13-Deployment",
            "timestamp", LocalDateTime.now().toString()
        );
    }
}
