package online.ritasilva.racknote.modules.api;

import java.util.List;
import online.ritasilva.racknote.modules.domain.ModuleEntity;
import online.ritasilva.racknote.modules.repo.ModuleRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/modules")
public class ModuleController {

    private final ModuleRepository repo;

    public ModuleController(ModuleRepository repo) {
        this.repo = repo;
    }


    @GetMapping
    public List<ModuleResponse> list() {
        return repo.findAll().stream()
        .map(ModuleController::toResponse)
        .toList();
    }

    private static ModuleResponse toResponse(
        ModuleEntity module
    ) {
        return new ModuleResponse(
            module.getId(),
            module.getName(),
            module.getBrand(),
            module.getPanelWidthHp(),
            module.getPanelHeightU(),
            module.getImagePath(),
            module.getDescription(),
            module.getDepthMm(),
            module.getFunctions(),
            module.getPowerPlus12vMa(),
            module.getPowerMinus12vMa(),
            module.getPowerPlus5vMa(),
            module.getCreatedAt()
        );
    }
}
