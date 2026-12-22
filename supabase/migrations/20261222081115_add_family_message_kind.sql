/*
# Add separate story type for family love stories

1. Modified Tables
- `family_messages`
  - Add `kind` (text, not null, default `reply`) to distinguish replies to the letter from stories written by Ayah or Mama.
  - Existing rows remain replies through the default value, so no existing messages are changed or lost.
2. Security
- The existing single-tenant RLS policies remain in place for both public reading and writing.
- Existing anon and authenticated grants already cover the new column for the app's inserts and reads.
3. Important Notes
- `reply` is used for responses to the letter.
- `love_story` is used for stories about why Ayah and Mama love each other.
*/

ALTER TABLE family_messages
ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT 'reply';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'family_messages_kind_check'
      AND conrelid = 'public.family_messages'::regclass
  ) THEN
    ALTER TABLE family_messages
    ADD CONSTRAINT family_messages_kind_check
    CHECK (kind IN ('reply', 'love_story'));
  END IF;
END $$;
