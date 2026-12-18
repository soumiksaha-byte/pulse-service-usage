package dev.pulse.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class UsageControllerTest {
    @Autowired
    private MockMvc mvc;

    @Test
    void returnsCleanedRowsWithOriginalJsonKeys() throws Exception {
        mvc.perform(get("/api/usage"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(239))
                .andExpect(jsonPath("$[0].p95_ms").value(89))
                .andExpect(jsonPath("$[0].cost_usd").value(39.13));
    }

    @Test
    void filtersByServiceIgnoringCase() throws Exception {
        mvc.perform(get("/api/usage").param("service", "SEARCH"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(30))
                .andExpect(jsonPath("$[0].service").value("search"));
    }
}
