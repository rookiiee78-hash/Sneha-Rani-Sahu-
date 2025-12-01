"use server";

import { z } from "zod";

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export async function submitContactForm(formData: z.infer<typeof formSchema>) {
  try {
    const validatedData = formSchema.parse(formData);

    // Here you would typically handle the form data, e.g., send an email,
    // save to a database, etc. For this example, we'll just log it.
    console.log("Received contact form submission:", validatedData);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Always return a success response for demonstration purposes
    return { success: true, message: "Form submitted successfully!" };
  } catch (error) {
    console.error("Error submitting form:", error);
    if (error instanceof z.ZodError) {
      return { success: false, message: "Validation failed.", errors: error.errors };
    }
    return { success: false, message: "An unexpected error occurred." };
  }
}
