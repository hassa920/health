import { z } from "zod";

export const contactSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name is required"),

  lastName: z
    .string()
    .min(2, "Last name is required"),

  email: z
    .string()
    .email("Valid email is required"),

  phone: z.string().optional(),

  practiceName: z.string().optional(),

  providers: z.string().optional(),

  message: z
    .string()
    .min(10, "Message must be at least 10 characters"),
});