/*
# Add submitter_ip column for spam-protection rate limiting

1. Modified Tables
- `quote_requests`: new nullable `submitter_ip` (text) column, storing the submitting IP address so the server can cap submissions per hour. Nullable, so existing rows are unaffected.

2. Security
- No policy changes: RLS stays insert-only for anon/authenticated, and the column is not granted to anon/authenticated INSERT column lists, so browsers cannot set it.
- service_role keeps full access for the server-side quote API.
*/
ALTER TABLE quote_requests ADD COLUMN IF NOT EXISTS submitter_ip text;
