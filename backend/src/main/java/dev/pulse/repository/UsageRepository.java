package dev.pulse.repository;

import com.fasterxml.jackson.databind.ObjectMapper;
import dev.pulse.model.Usage;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.util.List;

@Repository
public class UsageRepository {
    private final ObjectMapper mapper;

    public UsageRepository(ObjectMapper mapper) {
        this.mapper = mapper;
    }

    public List<Usage> loadAll() {
        try (var input = new ClassPathResource("service-usage.json").getInputStream()) {
            return List.of(mapper.readValue(input, Usage[].class));
        } catch (IOException exception) {
            throw new UncheckedIOException("Cannot load service-usage.json", exception);
        }
    }
}
