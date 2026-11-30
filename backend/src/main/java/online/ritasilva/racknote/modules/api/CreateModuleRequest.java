package online.ritasilva.racknote.modules.api;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import java.util.List;

public record CreateModuleRequest(
    @NotBlank @Size(max = 120) String brand,
    @NotBlank @Size(max = 160) String name,
    @Positive int panelWidthHp,
    @Positive int panelHeightU,
    @Positive Integer depthMm,
    @Size(max = 2000) String description,
    List<@NotBlank @Size(max = 80) String> functions,
    @PositiveOrZero Integer powerPlus12vMa,
    @PositiveOrZero Integer powerMinus12vMa,
    @PositiveOrZero Integer powerPlus5vMa,
    @Size(max = 2048) @Pattern(regexp = "^(https?://\\S+)?$") String imagePath
) {
  public CreateModuleRequest {
    brand = brand == null ? null : brand.trim();
    name = name == null ? null : name.trim();
    description = description == null ? null : description.trim();
    functions = functions == null
        ? List.of()
        : functions.stream().map(value -> value == null ? null : value.trim()).toList();
    imagePath = imagePath == null || imagePath.isBlank() ? null : imagePath.trim();
  }
}
