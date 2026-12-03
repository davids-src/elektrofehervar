import { z } from 'zod';
import { jobTypeOptions } from '@/lib/types';

export const allowedAttachmentMimeTypes = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
] as const;

export const quoteRequestSchema = z.object({
  name: z.string().trim().min(2, 'Kérjük, adja meg a nevét.').max(120),
  email: z
    .string()
    .trim()
    .email('Kérjük, adjon meg érvényes e-mail címet.')
    .max(200)
    .optional()
    .or(z.literal('')),
  phone: z
    .string()
    .trim()
    .min(7, 'Kérjük, adja meg a telefonszámát.')
    .max(30)
    .regex(/^[+0-9 ()\/-]+$/, 'Kérjük, érvényes telefonszámot adjon meg.'),
  city: z.string().trim().min(2, 'Kérjük, adja meg a települést.').max(120),
  jobType: z.enum(jobTypeOptions, {
    errorMap: () => ({ message: 'Kérjük, válasszon munkatípust.' }),
  }),
  propertyType: z.string().trim().max(120).optional().or(z.literal('')),
  preferredTime: z.string().trim().max(120).optional().or(z.literal('')),
  description: z
    .string()
    .trim()
    .min(10, 'Kérjük, írja le röviden a munkát (min. 10 karakter).')
    .max(4000),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Az adatkezelési hozzájárulás elfogadása kötelező.' }),
  }),
  // Honeypot field: real users never fill this.
  website: z.string().max(0).optional().or(z.literal('')),
  attachments: z
    .array(
      z.object({
        fileName: z.string().trim().min(1).max(255),
        fileType: z.enum(allowedAttachmentMimeTypes),
        fileSize: z.number().int().positive().max(5 * 1024 * 1024),
        data: z.string().startsWith('data:').max(7 * 1024 * 1024),
      })
    )
    .max(5)
    .optional(),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
