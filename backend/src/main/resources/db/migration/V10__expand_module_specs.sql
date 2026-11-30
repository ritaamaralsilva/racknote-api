ALTER TABLE modules
  ALTER COLUMN image_path DROP NOT NULL,
  ADD COLUMN description TEXT,
  ADD COLUMN depth_mm INTEGER,
  ADD COLUMN function_tags TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN power_plus_12v_ma INTEGER,
  ADD COLUMN power_minus_12v_ma INTEGER,
  ADD COLUMN power_plus_5v_ma INTEGER,
  ADD CONSTRAINT ck_modules_depth_mm CHECK (depth_mm IS NULL OR depth_mm > 0),
  ADD CONSTRAINT ck_modules_power_plus_12v CHECK (power_plus_12v_ma IS NULL OR power_plus_12v_ma >= 0),
  ADD CONSTRAINT ck_modules_power_minus_12v CHECK (power_minus_12v_ma IS NULL OR power_minus_12v_ma >= 0),
  ADD CONSTRAINT ck_modules_power_plus_5v CHECK (power_plus_5v_ma IS NULL OR power_plus_5v_ma >= 0);
