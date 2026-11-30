package online.ritasilva.racknote.modules.repo;

import java.util.UUID;
import online.ritasilva.racknote.modules.domain.ModuleReviewRequest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ModuleReviewRequestRepository extends JpaRepository<ModuleReviewRequest, UUID> {}
