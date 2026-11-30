package online.ritasilva.racknote.modules.api;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;

public record ModuleResponse(
    UUID id,
    String name,
    String brand,
    int panelWidthHp,
    int panelHeightU,
    String imagePath,
    String description,
    Integer depthMm,
    List<String> functions,
    Integer powerPlus12vMa,
    Integer powerMinus12vMa,
    Integer powerPlus5vMa,
    OffsetDateTime createdAt
) {}