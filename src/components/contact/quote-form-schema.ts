import * as z from 'zod';

export const QUOTE_CATEGORIES = [
  'Paper Cups',
  'Rosette - Candles',
  'Rosette - Home Decor',
  'Rosette - Soaps',
  'Wholesale Combo',
] as const;

export const quoteFormSchema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  businessName: z.string().optional(),
  phone: z.string().min(10, 'Please enter a valid 10-digit mobile number'),
  email: z.string().email('Please enter a valid email address').optional().or(z.literal('')),
  category: z.enum(QUOTE_CATEGORIES),
  quantityRange: z.string().min(1, 'Please select an estimated quantity range'),
  message: z.string().optional(),
  honeypot: z.string().max(0, 'Bot detected').optional(),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;
