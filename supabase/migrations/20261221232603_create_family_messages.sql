/*
# Create family_messages table (single-tenant, no auth)

1. New Tables
- `family_messages`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `sender_name` (text, not null) — who wrote the message (e.g. "Ayah" or "Ibu")
  - `message` (text, not null) — the prayer/reply text
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `family_messages`.
- Grant SELECT, INSERT to `anon` and `authenticated` — this app has no sign-in,
  so the anon-key frontend must be able to read and write.
- Policies allow read/insert only (no update/delete needed by the app).
*/

CREATE TABLE IF NOT EXISTS family_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE family_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON family_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anyone_can_read_family_messages" ON family_messages;
CREATE POLICY "anyone_can_read_family_messages" ON family_messages
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anyone_can_send_family_message" ON family_messages;
CREATE POLICY "anyone_can_send_family_message" ON family_messages
FOR INSERT TO anon, authenticated WITH CHECK (true);
