/*
# Create private storage bucket for CV uploads

## Purpose
Stores career application CV files privately. The bucket is NOT public —
files cannot be accessed via public URLs. Only authenticated admin users
(with service role or proper RLS policies) can read the files.

## 1. Storage Bucket
- `cv-uploads` — private bucket for CV files

## 2. Storage Policies
- INSERT: anon users can upload files (public visitors submitting applications)
- SELECT/UPDATE/DELETE: NO policies for anon — files are completely private
  from the public internet. Only the service role can access them.

## 3. Important Notes
1. The bucket is created as private (not public).
2. File paths use sanitized, randomly-generated identifiers (handled in
   the application layer) to prevent path guessing.
3. No public read access — CVs contain sensitive personal data.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('cv-uploads', 'cv-uploads', false)
ON CONFLICT (id) DO NOTHING;

-- Allow anon to upload files (public visitors submitting career applications)
DROP POLICY IF EXISTS "anon_upload_cv" ON storage.objects;
CREATE POLICY "anon_upload_cv"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'cv-uploads');
