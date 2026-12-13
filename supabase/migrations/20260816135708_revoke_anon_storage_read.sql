/*
# Revoke SELECT, UPDATE, DELETE from anon on storage.objects

## Purpose
Prevent anonymous users from listing, reading, or deleting files in the
cv-uploads bucket. The anon role should only be able to INSERT (upload)
files, never enumerate or read them.

## Changes
1. Revoke SELECT, UPDATE, DELETE from `anon` on `storage.objects`
2. Keep INSERT granted to `anon` (needed for CV uploads)

## Important Notes
1. RLS is enabled on storage.objects with only an INSERT policy for anon.
2. Even with RLS, the storage API helper functions (callable by anon)
   could allow enumeration if SELECT is granted. Revoking the table-level
   privilege closes this gap.
3. The `authenticated` role retains all privileges for admin access.
*/

REVOKE SELECT ON storage.objects FROM anon;
REVOKE UPDATE ON storage.objects FROM anon;
REVOKE DELETE ON storage.objects FROM anon;
