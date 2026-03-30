CREATE TABLE IF NOT EXISTS analytics (
  id bigserial PRIMARY KEY,
  user_id varchar(255),
  session_id varchar(255) NOT NULL,
  event_type varchar(50) NOT NULL,
  event_name varchar(255),
  url text,
  metadata jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_analytics_session ON analytics(session_id);
CREATE INDEX IF NOT EXISTS idx_analytics_event_type ON analytics(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON analytics(created_at);
