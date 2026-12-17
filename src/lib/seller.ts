import { z } from "zod";
import { isValidPhone, propertyTypeOptions } from "./enquiry";

/** What an owner sends when they want the agency to sell their property. */
export const sellerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number")
    .max(25, "Phone number is too long")
    .refine(isValidPhone, "Enter a valid phone number with 10 to 15 digits"),
  // Optional: many owners prefer a call.
  email: z
    .string()
    .trim()
    .max(200, "Email is too long")
    .refine((v) => v === "" || z.string().email().safeParse(v).success, {
      message: "Enter a valid email address, or leave this empty",
    }),
  propertyType: z.string().refine((v) => propertyTypeOptions.some((o) => o === v), {
    message: "Please choose a property type",
  }),
  location: z
    .string()
    .trim()
    .min(2, "Please enter where the property is")
    .max(120, "Location is too long"),
  area: z.string().trim().min(1, "Please enter the size of the property").max(60, "Size is too long"),
  expectedPrice: z
    .string()
    .trim()
    .min(1, "Please enter the price you expect")
    .max(60, "Price is too long"),
  message: z.string().trim().max(2000, "Details are too long"),
  sourcePage: z.string().max(200),
  // Hidden field a person leaves empty.
  company: z.string().max(200),
});

export type SellerInput = z.infer<typeof sellerSchema>;
