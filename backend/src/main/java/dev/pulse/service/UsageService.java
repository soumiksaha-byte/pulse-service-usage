package dev.pulse.service;

import dev.pulse.model.Usage;
import dev.pulse.repository.UsageRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
public class UsageService {
    private final List<Usage> rows;

    public UsageService(UsageRepository repository) {
        rows = clean(repository.loadAll());
    }

    public List<Usage> findUsage(String service) {
        if (service == null) {
            return rows;
        }
        return rows.stream()
                .filter(row -> service.equalsIgnoreCase(row.service()))
                .toList();
    }

    private static List<Usage> clean(List<Usage> input) {
        // Prefer the canonical spelling when a case variant conflicts on the same day.
        record Key(String date, String service, String region) {}
        Map<Key, Usage> unique = new LinkedHashMap<>();
        for (Usage row : input) {
            String name = row.service().trim().toLowerCase(Locale.ROOT);
            Key key = new Key(row.date(), name, row.region());
            if (unique.containsKey(key) && !name.equals(row.service())) {
                continue;
            }
            BigDecimal cost = row.costUsd();
            unique.put(key, new Usage(row.date(), name, row.region(), row.requests(), row.errors(),
                    row.p95Ms(), cost != null && cost.signum() < 0 ? null : cost));
        }
        return List.copyOf(unique.values());
    }
}
