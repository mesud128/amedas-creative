import { z } from "zod";

export const services = [
  "Video Production",
  "Graphic Design & Branding",
  "Social Media Management",
  "Web Development",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z.string().trim().email("Enter a valid email address."),
  company: z.string().trim().optional(),
  service: z.enum(services, { errorMap: () => ({ message: "Choose a service." }) }),
  budget: z.string().trim().optional(),
  message: z.string().trim().min(20, "Tell us a little more (at least 20 characters)."),
});

export type ContactInput = z.infer<typeof contactSchema>;
