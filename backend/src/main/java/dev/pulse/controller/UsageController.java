package dev.pulse.controller;

import dev.pulse.model.Usage;
import dev.pulse.service.UsageService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class UsageController {
    private final UsageService usageService;

    public UsageController(UsageService usageService) {
        this.usageService = usageService;
    }

    @GetMapping("/api/usage")
    public List<Usage> getUsage(@RequestParam(required = false) String service) {
        return usageService.findUsage(service);
    }
}
