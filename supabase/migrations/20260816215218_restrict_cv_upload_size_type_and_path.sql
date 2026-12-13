/*
# Restrict CV uploads to real CV files in the cvs/ prefix

## Purpose
The cv-uploads bucket had no size ceiling and no MIME allowlist, and the only
storage policy constrained the bucket id and nothing else. Any holder of the
public anon key could upload files of any type and any size to any path inside
the bucket. All size and format checking lived in browser code and was skipped
by a direct request to the storage REST API.

## Changes
1. Set file_size_limit on cv-uploads to 5 MB, matching MAX_CV_SIZE in the app.
2. Set allowed_mime_types to the three CV formats the form accepts.
3. Replace policy anon_upload_cv so the object name must also match
   ^cvs/<safe-name>.(pdf|doc|docx)$, pinning uploads to the cvs/ prefix and to
   a CV extension with no path traversal characters.

## Important Notes
1. The app uploads to `cvs/<timestamp>-<random>.<ext>` via sanitizeFilename, so
   legitimate uploads continue to satisfy the new name pattern.
2. The client is being updated in the same change to send a contentType derived
   from the file extension, because browsers report an empty type for some .doc
   files and the new MIME allowlist would otherwise reject them.
3. No object rows are touched; this only constrains future inserts.
*/

UPDATE storage.buckets
SET file_size_limit = 5242880,
    allowed_mime_types = ARRAY[
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]
WHERE id = 'cv-uploads';

DROP POLICY IF EXISTS "anon_upload_cv" ON storage.objects;

CREATE POLICY "anon_upload_cv"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    bucket_id = 'cv-uploads'
    AND name ~ '^cvs/[A-Za-z0-9._-]{1,120}\.(pdf|doc|docx)$'
  );
