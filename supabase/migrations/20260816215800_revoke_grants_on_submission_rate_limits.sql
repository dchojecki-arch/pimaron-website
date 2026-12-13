/*
# Revoke default grants on the rate limit counter

## Purpose
submission_rate_limits inherited the schema default privileges, so anon and
authenticated held SELECT, INSERT, UPDATE and DELETE on it. Row level security
is enabled with no policies, so every one of those commands is already denied,
but the grants are unnecessary standing privilege on the table that enforces the
anti abuse limit and should not be there.

## Findings addressed
- F6: the rate limit counter must not be reachable from the browser at all

## Changes
1. Revoke all privileges on submission_rate_limits from anon and authenticated.

## Important Notes
1. The BEFORE INSERT triggers on contact_submissions and career_applications run
   as the SECURITY DEFINER owner, not as the calling role, so they continue to
   read and write this table after the revoke.
2. The submit-notifications edge function reaches it with the service role key,
   which bypasses both grants and row level security.
*/

REVOKE ALL ON submission_rate_limits FROM anon;
REVOKE ALL ON submission_rate_limits FROM authenticated;
