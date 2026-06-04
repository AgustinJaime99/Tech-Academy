import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().email(),
});
export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const contactSchema = z.object({
  name: z.string().min(2, "min"),
  email: z.string().email("email"),
  subject: z.string().min(3, "min"),
  message: z.string().min(10, "min"),
});
export type ContactValues = z.infer<typeof contactSchema>;

export const loginSchema = z.object({
  username: z.string().min(1, "required"),
  password: z.string().min(1, "required"),
});
export type LoginValues = z.infer<typeof loginSchema>;
