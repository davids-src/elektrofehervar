/*
# Create quote request and reference tables

1. New Tables
- `quote_requests`: incoming quote requests from the public contact form.
  Columns: name, email, phone, city, job_type, property_type, preferred_time, description, consent, status, created_at.
- `quote_request_attachments`: files attached to a quote request, stored as base64 with file name, MIME type and size.
- `reference_projects`: published reference projects shown on the references page.
  Columns: title, location, category (lakossagi | halozatfelujitas | eloszto | ceges), description, image_url, image_alt, completed_at, published, sort_order.

2. Security
- Row Level Security enabled on all three tables.
- `quote_requests` and `quote_request_attachments`: anon and authenticated roles may INSERT only, so submitted data stays private (no read access through the Data API).
- `reference_projects`: anon and authenticated roles may SELECT published rows only.
- Explicit grants limited to the verbs used; service_role has full access for the server-side quote API.
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  city text NOT NULL,
  job_type text NOT NULL,
  property_type text,
  preferred_time text,
  description text NOT NULL,
  consent boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS quote_request_attachments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_request_id uuid NOT NULL REFERENCES quote_requests(id) ON DELETE CASCADE,
  file_name text NOT NULL,
  file_type text NOT NULL,
  file_size integer NOT NULL,
  data text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reference_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  location text,
  category text NOT NULL CHECK (category IN ('lakossagi','halozatfelujitas','eloszto','ceges')),
  description text NOT NULL,
  image_url text,
  image_alt text,
  completed_at date,
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_reference_projects_published ON reference_projects (published, sort_order);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_request_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reference_projects ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, phone, city, job_type, property_type, preferred_time, description, consent) ON quote_requests TO anon, authenticated;
GRANT INSERT (quote_request_id, file_name, file_type, file_size, data) ON quote_request_attachments TO anon, authenticated;
GRANT SELECT ON reference_projects TO anon, authenticated;
GRANT ALL ON quote_requests, quote_request_attachments, reference_projects TO service_role;

DROP POLICY IF EXISTS "anon_insert_quote_requests" ON quote_requests;
CREATE POLICY "anon_insert_quote_requests" ON quote_requests FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_insert_quote_request_attachments" ON quote_request_attachments;
CREATE POLICY "anon_insert_quote_request_attachments" ON quote_request_attachments FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_select_published_references" ON reference_projects;
CREATE POLICY "public_select_published_references" ON reference_projects FOR SELECT TO anon, authenticated USING (published = true);
