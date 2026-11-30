package online.ritasilva.racknote.modules.api;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.net.InetAddress;
import java.net.UnknownHostException;
import java.time.OffsetDateTime;
import java.util.UUID;
import online.ritasilva.racknote.modules.domain.ModuleReviewRequest;
import online.ritasilva.racknote.modules.repo.ModuleRepository;
import online.ritasilva.racknote.modules.repo.ModuleReviewRequestRepository;
import org.hibernate.exception.ConstraintViolationException;
import org.springframework.context.annotation.Profile;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@Profile("local-review")
@RequestMapping("/api/module-review-requests")
public class ModuleReviewController {
    private final ModuleReviewRequestRepository requests;
    private final ModuleRepository modules;

    public ModuleReviewController(ModuleReviewRequestRepository requests, ModuleRepository modules) {
        this.requests = requests;
        this.modules = modules;
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public ReviewResponse create(@Valid @RequestBody ReviewInput input, HttpServletRequest request) {
        try {
            if (!InetAddress.getByName(request.getRemoteAddr()).isLoopbackAddress()) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Local requests only.");
            }
        } catch (UnknownHostException e) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Local requests only.", e);
        }

        if (modules.existsByBrandIgnoreCaseAndNameIgnoreCase(input.brand(), input.name())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This module already exists in the catalog.");
        }

        try {
            ModuleReviewRequest saved = requests.saveAndFlush(new ModuleReviewRequest(input.brand(), input.name()));
            return new ReviewResponse(saved.getId(), saved.getBrand(), saved.getName(), saved.getStatus(), saved.getCreatedAt());
        } catch (DataIntegrityViolationException e) {
            Throwable cause = e;
            while (cause != null) {
                if (cause instanceof ConstraintViolationException violation
                    && "ux_pending_module_review_brand_name".equals(violation.getConstraintName())) {
                    throw new ResponseStatusException(HttpStatus.CONFLICT, "This module is already pending review.", e);
                }
                cause = cause.getCause();
            }
            throw e;
        }
    }

    public record ReviewInput(@NotBlank @Size(max = 120) String brand, @NotBlank @Size(max = 160) String name) {
        public ReviewInput {
            brand = brand == null ? null : brand.trim();
            name = name == null ? null : name.trim();
        }
    }

    public record ReviewResponse(UUID id, String brand, String name, String status, OffsetDateTime createdAt) {}
}
