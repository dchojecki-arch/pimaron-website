import { z } from 'zod';

const serviceOptions = [
  'residentEngineering',
  'qualityControl',
  'productionOutsourcing',
  'sortingInspection',
  'rework',
  'productionSupport',
  'other',
] as const;

const teamSizeOptions = ['1-5', '6-10', '11-20', '20+', 'notSure'] as const;

const countryMinLength = 2;
const messageMinLength = 10;
const honeypotMax = 0;

/*
 * Upper bounds mirror the CHECK expressions in the row level security policies
 * on contact_submissions and career_applications. Keep the two in step: the
 * database is the enforcing layer, these bounds exist so the browser reports a
 * field error instead of the request failing.
 */
const MAX_NAME = 100;
const MAX_COMPANY = 200;
const MAX_EMAIL = 254;
const MAX_PHONE = 50;
const MAX_COUNTRY = 100;
const MAX_LOCATION = 200;
const MAX_TEAM_SIZE = 50;
const MAX_MESSAGE = 5000;
const MAX_SOURCE_PAGE = 300;

export const contactSchema = z.object({
  company: z.string().min(2, 'Company name is required').max(MAX_COMPANY, 'Company name is too long'),
  firstName: z.string().min(1, 'First name is required').max(MAX_NAME, 'First name is too long'),
  lastName: z.string().min(1, 'Last name is required').max(MAX_NAME, 'Last name is too long'),
  email: z.string().email('Please enter a valid business email').max(MAX_EMAIL, 'Email address is too long'),
  phone: z.string().max(MAX_PHONE, 'Phone number is too long').optional(),
  country: z.string().min(countryMinLength, 'Country is required').max(MAX_COUNTRY, 'Country is too long'),
  service: z.enum(serviceOptions, { message: 'Please select a service' }),
  projectLocation: z.string().max(MAX_LOCATION, 'Project location is too long').optional(),
  estimatedStartDate: z.string().max(40).optional(),
  teamSize: z.string().max(MAX_TEAM_SIZE).optional(),
  message: z
    .string()
    .min(messageMinLength, 'Please tell us a bit more about your needs')
    .max(MAX_MESSAGE, 'Please shorten your message'),
  privacyConsent: z.boolean().refine((v) => v === true, 'You must accept the privacy policy'),
  language: z.string().max(5),
  sourcePage: z.string().max(MAX_SOURCE_PAGE).optional(),
  website: z.string().max(honeypotMax).optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const startProjectSchema = z.object({
  service: z.enum(serviceOptions, { message: 'Please select a service' }),
  projectLocation: z
    .string()
    .min(2, 'Project location is required')
    .max(MAX_LOCATION, 'Project location is too long'),
  estimatedStartDate: z
    .string()
    .min(1, 'Please indicate when the project should start')
    .max(40, 'Please use a shorter date'),
  teamSize: z.enum(teamSizeOptions, { message: 'Please select a team size' }),
  company: z.string().min(2, 'Company name is required').max(MAX_COMPANY, 'Company name is too long'),
  firstName: z.string().min(1, 'First name is required').max(MAX_NAME, 'First name is too long'),
  lastName: z.string().min(1, 'Last name is required').max(MAX_NAME, 'Last name is too long'),
  email: z.string().email('Please enter a valid business email').max(MAX_EMAIL, 'Email address is too long'),
  phone: z.string().max(MAX_PHONE, 'Phone number is too long').optional(),
  country: z.string().min(countryMinLength, 'Country is required').max(MAX_COUNTRY, 'Country is too long'),
  message: z.string().max(MAX_MESSAGE, 'Please shorten your message').optional(),
  privacyConsent: z.boolean().refine((v) => v === true, 'You must accept the privacy policy'),
  language: z.string().max(5),
  sourcePage: z.string().max(MAX_SOURCE_PAGE).optional(),
  website: z.string().max(honeypotMax).optional(),
});

export type StartProjectFormData = z.infer<typeof startProjectSchema>;


