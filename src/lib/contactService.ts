import { supabase } from '@/lib/supabase';
import type { ContactFormData, StartProjectFormData } from '@/lib/validations';

interface ContactSubmissionRow {
  company: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  country: string;
  service: string;
  project_location: string | null;
  estimated_start_date: string | null;
  team_size: string | null;
  message: string;
  language: string;
  source_page: string | null;
  privacy_consent: boolean;
  privacy_consent_timestamp: string;
  status: string;
  email_status: string;
  source_form: string;
}

export interface ContactSubmissionResult {
  success: boolean;
  error?: string;
}

const SERVICE_MAP: Record<string, string> = {
  residentEngineering: 'Resident Engineering',
  qualityControl: 'Quality Control',
  productionOutsourcing: 'Production Outsourcing',
  sortingInspection: 'Sorting & Inspection',
  rework: 'Rework',
  productionSupport: 'Production Support',
  other: 'Other',
};

function mapService(service: string): string {
  return SERVICE_MAP[service] || service;
}

function buildRow(
  data: ContactFormData | StartProjectFormData,
  sourceForm: 'contact' | 'rfq',
): ContactSubmissionRow {
  return {
    company: data.company,
    first_name: data.firstName,
    last_name: data.lastName,
    email: data.email,
    phone: data.phone || null,
    country: data.country,
    service: mapService(data.service),
    project_location: data.projectLocation || null,
    estimated_start_date: data.estimatedStartDate || null,
    team_size: 'teamSize' in data ? (data.teamSize || null) : null,
    message: data.message || '',
    language: data.language,
    source_page: data.sourcePage || null,
    privacy_consent: true,
    privacy_consent_timestamp: new Date().toISOString(),
    status: 'new',
    email_status: 'pending',
    source_form: sourceForm,
  };
}

async function sendNotification(
  type: 'contact' | 'rfq',
  row: ContactSubmissionRow,
  submissionId: string,
): Promise<boolean> {
  try {
    const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/submit-notifications`;
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ type, data: row, submission_id: submissionId }),
    });
    if (!res.ok) return false;
    const body = await res.json();
    return body?.success === true;
  } catch {
    return false;
  }
}

async function submitForm(
  data: ContactFormData | StartProjectFormData,
  formStartTime: number,
  sourceForm: 'contact' | 'rfq',
): Promise<ContactSubmissionResult> {
  const minDuration = 2000;
  if (Date.now() - formStartTime < minDuration) {
    return { success: false, error: 'Submission too fast' };
  }

  if (data.website) {
    return { success: true };
  }

  const row = buildRow(data, sourceForm);

  try {
    const { error } = await supabase
      .from('contact_submissions')
      .insert(row);

    if (error) {
      return { success: false, error: 'Submission failed' };
    }

    const emailSent = await sendNotification(sourceForm, row, '');

    if (!emailSent) {
      return { success: true };
    }

    return { success: true };
  } catch {
    return { success: false, error: 'Submission failed' };
  }
}

export async function submitContact(
  data: ContactFormData,
  formStartTime: number,
): Promise<ContactSubmissionResult> {
  return submitForm(data, formStartTime, 'contact');
}

export async function submitRfq(
  data: StartProjectFormData,
  formStartTime: number,
): Promise<ContactSubmissionResult> {
  return submitForm(data, formStartTime, 'rfq');
}
