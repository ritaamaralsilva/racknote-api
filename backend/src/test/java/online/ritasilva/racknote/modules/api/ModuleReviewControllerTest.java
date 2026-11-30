package online.ritasilva.racknote.modules.api;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import online.ritasilva.racknote.modules.domain.ModuleReviewRequest;
import online.ritasilva.racknote.modules.repo.ModuleRepository;
import online.ritasilva.racknote.modules.repo.ModuleReviewRequestRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Mockito;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

class ModuleReviewControllerTest {
    private ModuleRepository modules;
    private ModuleReviewRequestRepository requests;
    private MockMvc mvc;

    @BeforeEach
    void setUp() {
        modules = Mockito.mock(ModuleRepository.class);
        requests = Mockito.mock(ModuleReviewRequestRepository.class);
        mvc = MockMvcBuilders.standaloneSetup(new ModuleReviewController(requests, modules)).build();
    }

    @Test
    void savesOnlyTrimmedIdentityAsPending() throws Exception {
        when(requests.saveAndFlush(any(ModuleReviewRequest.class))).thenAnswer(invocation -> invocation.getArgument(0));
        mvc.perform(post("/api/module-review-requests")
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"brand\":\" Make Noise \",\"name\":\" Maths \"}"))
            .andExpect(status().isCreated());

        var saved = ArgumentCaptor.forClass(ModuleReviewRequest.class);
        verify(requests).saveAndFlush(saved.capture());
        org.junit.jupiter.api.Assertions.assertEquals("Make Noise", saved.getValue().getBrand());
        org.junit.jupiter.api.Assertions.assertEquals("Maths", saved.getValue().getName());
        org.junit.jupiter.api.Assertions.assertEquals("PENDING", saved.getValue().getStatus());
    }

    @Test
    void rejectsBlankIdentityAndRemoteClients() throws Exception {
        mvc.perform(post("/api/module-review-requests").contentType(MediaType.APPLICATION_JSON)
            .content("{\"brand\":\" \",\"name\":\"Maths\"}")).andExpect(status().isBadRequest());
        mvc.perform(post("/api/module-review-requests").with(request -> {
            request.setRemoteAddr("192.0.2.1");
            return request;
        }).contentType(MediaType.APPLICATION_JSON)
            .content("{\"brand\":\"Make Noise\",\"name\":\"Maths\"}")).andExpect(status().isForbidden());
    }

    @Test
    void rejectsExistingCatalogEntry() throws Exception {
        when(modules.existsByBrandIgnoreCaseAndNameIgnoreCase("Make Noise", "Maths")).thenReturn(true);
        mvc.perform(post("/api/module-review-requests").contentType(MediaType.APPLICATION_JSON)
            .content("{\"brand\":\"Make Noise\",\"name\":\"Maths\"}")).andExpect(status().isConflict());
    }
}
