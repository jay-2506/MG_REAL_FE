import { z } from 'zod';

const indianPhoneRegex = /^(\+91[\s-]?)?[6-9]\d{9}$/;

export const profileSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required.').max(100),
  phone: z.string().trim().regex(indianPhoneRegex, 'Enter a valid +91 mobile number.'),
  preferredLocalities: z.string().max(200).optional(),
  marketingConsent: z.boolean().optional(),
});
