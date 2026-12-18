import { z } from 'zod';

const indianPhoneRegex = /^(\+91[\s-]?)?[6-9]\d{9}$/;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please provide your full name.').max(100),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .regex(indianPhoneRegex, 'Please enter a valid 10-digit Indian mobile number.'),
  enquiryType: z.enum(['contact_advisor', 'callback', 'general', 'sell_property']).default('contact_advisor'),
  preferredContactTime: z.string().optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief note about your requirements (at least 10 characters).')
    .max(1500),
  consentAccepted: z.literal(true, {
    errorMap: () => ({ message: 'Consent is required so our advisory team can contact you.' }),
  }),
  website: z.string().max(0).optional(), // Honeypot field
});

export const siteVisitSchema = z.object({
  visitorName: z.string().trim().min(2, 'Please enter your name.').max(100),
  visitorEmail: z.string().trim().email('Please enter a valid email address.'),
  visitorPhone: z
    .string()
    .trim()
    .regex(indianPhoneRegex, 'Please enter a valid 10-digit Indian mobile number.'),
  preferredDate: z.string().min(1, 'Please choose a preferred date.'),
  preferredSlot: z.enum(['morning', 'afternoon', 'evening']),
  notes: z.string().max(500).optional(),
  consentAccepted: z.literal(true, {
    errorMap: () => ({ message: 'Consent is required to schedule a site visit.' }),
  }),
  website: z.string().max(0).optional(), // Honeypot
});

export const dataRequestSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required.'),
  email: z.string().trim().email('Valid email address is required.'),
  phone: z
    .string()
    .trim()
    .regex(indianPhoneRegex, 'Enter a valid 10-digit Indian mobile number.'),
  requestType: z.enum(['correction', 'deletion', 'access_summary', 'consent_withdrawal']),
  details: z.string().trim().min(15, 'Please specify the records or details for this request.'),
  website: z.string().max(0).optional(),
});
