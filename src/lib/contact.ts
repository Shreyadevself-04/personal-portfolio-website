import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Keep your name under 100 characters."),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  idea: z
    .string()
    .trim()
    .min(10, "Add a little more detail (10+ characters).")
    .max(2000, "Keep it under 2000 characters."),
});

export type ContactField = keyof z.infer<typeof contactSchema>;

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  /** echoed back so a failed submit doesn't wipe the form */
  values?: Record<ContactField, string>;
};
