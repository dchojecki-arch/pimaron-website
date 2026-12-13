/*
# Enforce submission rate limits on the server

## Purpose
The honeypot field and the two second minimum fill time were implemented in
contactService.ts and careerService.ts, which are bundled into the browser. A
direct REST request to either table never executes them, so there was no limit
at all on how many rows an automated client could insert.

## Findings addressed
- F6: spam controls existed only in the browser and inserts were unlimited

## Changes
1. Create table submission_rate_limits to hold one row per accepted submission,
   keyed on the forwarded client address and the target table.
2. Enable row level security on it and add no policies, so neither anon nor
   authenticated can read or write it through the Data API.
3. Create SECURITY DEFINER trigger function enforce_submission_rate_limit that
   reads the client address from the request headers, counts recent accepted
   submissions for that address and table, and raises when the hourly cap is
   reached.
4. Attach it as a BEFORE INSERT trigger on contact_submissions and on
   career_applications.
5. Revoke EXECUTE on the function from PUBLIC, anon and authenticated so it is
   not callable as an RPC. Triggers do not require EXECUTE, so the limit still
   applies.

## Important Notes
1. The cap is 5 submissions per address per hour per form, which is far above
   normal use for a business enquiry form and still stops bulk automation.
2. search_path is pinned on the function, which is required for SECURITY
   DEFINER code.
3. Requests arriving without a forwarded address share the 'unknown' bucket
   rather than bypassing the limit.
4. Rows older than 24 hours are pruned opportunistically on insert so the table
   does not grow without bound.
*/

CREATE TABLE IF NOT EXISTS submission_rate_limits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_key text NOT NULL,
  scope text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE submission_rate_limits ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS submission_rate_limits_lookup_idx
  ON submission_rate_limits (client_key, scope, created_at DESC);

CREATE OR REPLACE FUNCTION enforce_submission_rate_limit()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_headers json;
  v_ip text;
  v_count integer;
  v_limit integer := 5;
BEGIN
  BEGIN
    v_headers := current_setting('request.headers', true)::json;
  EXCEPTION WHEN others THEN
    v_headers := NULL;
  END;

  IF v_headers IS NOT NULL THEN
    v_ip := btrim(split_part(coalesce(v_headers ->> 'x-forwarded-for', ''), ',', 1));
  END IF;

  IF v_ip IS NULL OR v_ip = '' THEN
    v_ip := 'unknown';
  END IF;

  SELECT count(*) INTO v_count
  FROM submission_rate_limits
  WHERE client_key = v_ip
    AND scope = TG_TABLE_NAME
    AND created_at > now() - interval '1 hour';

  IF v_count >= v_limit THEN
    RAISE EXCEPTION 'submission rate limit reached';
  END IF;

  INSERT INTO submission_rate_limits (client_key, scope)
  VALUES (v_ip, TG_TABLE_NAME);

  DELETE FROM submission_rate_limits
  WHERE created_at < now() - interval '24 hours';

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION enforce_submission_rate_limit() FROM PUBLIC;
REVOKE ALL ON FUNCTION enforce_submission_rate_limit() FROM anon;
REVOKE ALL ON FUNCTION enforce_submission_rate_limit() FROM authenticated;

DROP TRIGGER IF EXISTS rate_limit_contact_submissions ON contact_submissions;
CREATE TRIGGER rate_limit_contact_submissions
  BEFORE INSERT ON contact_submissions
  FOR EACH ROW EXECUTE FUNCTION enforce_submission_rate_limit();

DROP TRIGGER IF EXISTS rate_limit_career_applications ON career_applications;
CREATE TRIGGER rate_limit_career_applications
  BEFORE INSERT ON career_applications
  FOR EACH ROW EXECUTE FUNCTION enforce_submission_rate_limit();
