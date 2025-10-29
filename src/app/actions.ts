"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  organization: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters long."),
});

type State = {
  errors?: {
    name?: string[];
    email?: string[];
    organization?: string[];
    message?: string[];
  };
  message?: string | null;
  success?: boolean;
};

export async function submitContactForm(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    organization: formData.get("organization"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Error: Please check your input and try again.",
      success: false,
    };
  }

  // In a real application, you would process the data, e.g., send an email or save to a database.
  console.log("New contact form submission:", validatedFields.data);

  return {
    message: "Thank you for your inquiry! We will get back to you shortly.",
    success: true,
  };
}
