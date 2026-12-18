import { z } from 'zod';

export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const FULL_NAME_REGEX = /^[A-Za-z][A-Za-z\s'.-]{1,98}[A-Za-z.]$/;
export const INDIAN_PHONE_REGEX = /^(\+91[\s-]?)?[6-9]\d{9}$/;
export const LOGIN_PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*[\d\W])\S{6,64}$/;
export const SIGNUP_PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,64}$/;

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .regex(EMAIL_REGEX, 'Please enter a valid email address (e.g. name@domain.com).'),
  password: z
    .string()
    .regex(
      LOGIN_PASSWORD_REGEX,
      'Password must be 6–64 characters without spaces and include letters and numbers or symbols.'
    ),
});

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .regex(
        FULL_NAME_REGEX,
        'Enter a valid full name (letters and spaces only, 2–100 characters).'
      ),
    email: z
      .string()
      .trim()
      .regex(EMAIL_REGEX, 'Please enter a valid email address (e.g. name@domain.com).'),
    phone: z
      .string()
      .trim()
      .regex(INDIAN_PHONE_REGEX, 'Please enter a valid 10-digit Indian mobile number (+91).'),
    password: z
      .string()
      .regex(
        SIGNUP_PASSWORD_REGEX,
        'Password must be 8–64 characters with uppercase, lowercase, a number, a special character, and no spaces.'
      ),
    confirmPassword: z.string(),
    privacyConsent: z.literal(true, {
      errorMap: () => ({ message: 'Please accept the Privacy Policy to create an account.' }),
    }),
    marketingConsent: z.boolean().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .regex(EMAIL_REGEX, 'Please enter a valid email address (e.g. name@domain.com).'),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .regex(
        SIGNUP_PASSWORD_REGEX,
        'Password must be 8–64 characters with uppercase, lowercase, a number, a special character, and no spaces.'
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });
