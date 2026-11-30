package online.ritasilva.racknote.modules.domain;

import jakarta.persistence.*;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "modules")
public class ModuleEntity {
    
    @Id
    @GeneratedValue
    @Column(nullable = false, updatable = false)
    private UUID id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String brand;

    @Column(name = "panel_height_u", nullable = false)
    private int panelHeightU;

    @Column(name = "panel_width_hp", nullable = false)
    private int panelWidthHp;

    @Column(name = "image_path")
    private String imagePath;

    @Column(name = "description")
    private String description;

    @Column(name = "depth_mm")
    private Integer depthMm;

    @Column(name = "function_tags", nullable = false, columnDefinition = "text[]")
    private String[] functions = new String[0];

    @Column(name = "power_plus_12v_ma")
    private Integer powerPlus12vMa;

    @Column(name = "power_minus_12v_ma")
    private Integer powerMinus12vMa;

    @Column(name = "power_plus_5v_ma")
    private Integer powerPlus5vMa;

    @Column(name = "created_at", nullable = false)
    private OffsetDateTime createdAt;
    
    protected ModuleEntity() {
        // for JPA
    }

    public ModuleEntity(
        String brand,
        String name,
        int panelWidthHp,
        int panelHeightU,
        Integer depthMm,
        String description,
        List<String> functions,
        Integer powerPlus12vMa,
        Integer powerMinus12vMa,
        Integer powerPlus5vMa,
        String imagePath
    ) {
        this.name = name;
        this.brand = brand;
        this.panelHeightU = panelHeightU;
        this.panelWidthHp = panelWidthHp;
        this.depthMm = depthMm;
        this.description = description;
        this.functions = functions.toArray(String[]::new);
        this.powerPlus12vMa = powerPlus12vMa;
        this.powerMinus12vMa = powerMinus12vMa;
        this.powerPlus5vMa = powerPlus5vMa;
        this.imagePath = imagePath;
        this.createdAt = OffsetDateTime.now();
    }
// getters
    public UUID getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getBrand() {
        return brand;
    }

    public int getPanelWidthHp() {
        return panelWidthHp;
    }

    public int getPanelHeightU() {
        return panelHeightU;
    }
    
    public String getImagePath() {
        return imagePath;
    }

    public String getDescription() {
        return description;
    }

    public Integer getDepthMm() {
        return depthMm;
    }

    public List<String> getFunctions() {
        return List.of(functions);
    }

    public Integer getPowerPlus12vMa() {
        return powerPlus12vMa;
    }

    public Integer getPowerMinus12vMa() {
        return powerMinus12vMa;
    }

    public Integer getPowerPlus5vMa() {
        return powerPlus5vMa;
    }

    public OffsetDateTime getCreatedAt() {
        return createdAt;
    }
}