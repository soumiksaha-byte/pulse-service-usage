package dev.pulse.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.math.BigDecimal;

public record Usage(
        String date,
        String service,
        String region,
        long requests,
        long errors,
        @JsonProperty("p95_ms") Integer p95Ms,
        @JsonProperty("cost_usd") BigDecimal costUsd
) {}
