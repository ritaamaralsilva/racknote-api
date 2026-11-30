CREATE TABLE module_review_requests (
  id UUID PRIMARY KEY,
  brand VARCHAR(120) NOT NULL CHECK (length(trim(brand)) > 0),
  name VARCHAR(160) NOT NULL CHECK (length(trim(name)) > 0),
  status VARCHAR(16) NOT NULL DEFAULT 'PENDING'
    CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
  created_at TIMESTAMPTZ NOT NULL
);

CREATE UNIQUE INDEX ux_pending_module_review_brand_name
  ON module_review_requests (lower(trim(brand)), lower(trim(name)))
  WHERE status = 'PENDING';
