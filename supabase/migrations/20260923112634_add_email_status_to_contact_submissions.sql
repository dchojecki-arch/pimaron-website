/*
# Add email_status column to contact_submissions

## Purpose
Track whether the notification email was sent successfully for each
contact form and RFQ submission, so submissions are never lost even
when email delivery fails.

## Changes
- Add `email_status` column (text, NOT NULL, default 'pending') to
  `contact_submissions`. Allowed values: 'pending', 'sent', 'failed'.
- Add `source_form` column (text, NOT NULL, default 'contact') to
  distinguish contact form submissions from RFQ submissions.

## Security
- No policy changes. The columns are server-managed; anon inserts
  will use the default values which are enforced by the existing
  validation trigger.
*/

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'contact_submissions'
      AND column_name = 'email_status'
  ) THEN
    ALTER TABLE contact_submissions
      ADD COLUMN email_status text NOT NULL DEFAULT 'pending';
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'contact_submissions'
      AND column_name = 'source_form'
  ) THEN
    ALTER TABLE contact_submissions
      ADD COLUMN source_form text NOT NULL DEFAULT 'contact';
  END IF;
END $$;
