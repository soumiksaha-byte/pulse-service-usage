package dev.pulse;

import com.fasterxml.jackson.databind.ObjectMapper;
import dev.pulse.model.Usage;
import dev.pulse.repository.UsageRepository;
import dev.pulse.service.UsageService;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class UsageTest {
    @Test void preservesValidFieldsAndResolvesConflicts() throws Exception {
        var service = new UsageService(new UsageRepository(new ObjectMapper()));
        var rows = service.findUsage(null);
        assertEquals(239, rows.size());
        assertEquals(8, rows.stream().map(Usage::service).distinct().count());
        assertEquals(30, service.findUsage("Payments-API").size());
        assertEquals(95398, service.findUsage("payments-api").stream()
                .filter(r -> r.date().endsWith("-19")).findFirst().orElseThrow().requests());
        assertEquals(2, rows.stream().filter(r -> r.p95Ms() == null).count());
        assertEquals(273809, rows.stream().filter(r -> r.costUsd() == null)
                .findFirst().orElseThrow().requests());
    }
}
